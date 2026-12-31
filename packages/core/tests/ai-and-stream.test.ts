import { describe, expect, it, vi } from 'vitest';
import { buildMiniGamePrompt, extractMiniGameCode, MINIGAME_API_SPEC } from '../lib/ai';
import { parseToolArgs, toOpenAiTools } from '../lib/openai-messages';
import {
  buildSessionHeaders,
  consumeOpenAiTextStream,
  extractCompletionUsage,
  parseSseJsonLines,
  resolveSessionHeaders,
  upgradeLegacyMimoModel,
} from '../lib/openai-stream';

function createStreamResponse(chunks: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
  return new Response(stream);
}

describe('core/lib/ai 与 openai-stream 共享辅助', () => {
  it('buildMiniGamePrompt 支持有变量与无变量两种场景', () => {
    const withVars = buildMiniGamePrompt(MINIGAME_API_SPEC, { score: '得分', passed: '是否通关' });
    expect(withVars).toContain('interface MiniGameAPI');
    expect(withVars).toContain('- score: 得分');
    expect(withVars).toContain('- passed: 是否通关');

    const withoutVars = buildMiniGamePrompt(MINIGAME_API_SPEC);
    expect(withoutVars).toContain('无特定变量');
  });

  it('extractMiniGameCode 剥离各类代码块围栏并保留纯净源码', () => {
    expect(extractMiniGameCode('```javascript\nexport default {};\n```')).toBe('export default {};');
    expect(extractMiniGameCode('```js\nconst a = 1;\n```')).toBe('const a = 1;');
    expect(extractMiniGameCode('```\nexport default { init() {} };\n```')).toBe('export default { init() {} };');
    expect(extractMiniGameCode('  export default {};  ')).toBe('export default {};');
  });

  it('upgradeLegacyMimoModel 自动将历史 2.5 模型升级到 2.6 系列', () => {
    expect(upgradeLegacyMimoModel('mimo-v2.5', 'fallback')).toBe('mimo-v2.6-flash');
    expect(upgradeLegacyMimoModel('mimo-v2.5-pro', 'fallback')).toBe('mimo-v2.6-pro');
    expect(upgradeLegacyMimoModel('deepseek-v4.1-flash', 'fallback')).toBe('deepseek-v4.1-flash');
    expect(upgradeLegacyMimoModel(undefined, 'fallback-model')).toBe('fallback-model');
  });

  it('resolveSessionHeaders 与 buildSessionHeaders 保证会话头一致', () => {
    expect(buildSessionHeaders()).toEqual({});
    expect(buildSessionHeaders('ses_explicit')).toEqual({
      'x-opencode-session': 'ses_explicit',
      'x-session-id': 'ses_explicit',
    });

    const fromHeader = resolveSessionHeaders({ 'x-opencode-session': 'ses_from_header', Custom: '1' });
    expect(fromHeader.sessionId).toBe('ses_from_header');
    expect(fromHeader.headers['x-session-id']).toBe('ses_from_header');
    expect(fromHeader.headers.Custom).toBe('1');

    const generated = resolveSessionHeaders();
    expect(generated.sessionId).toMatch(/^ses_/);
    expect(generated.headers['x-opencode-session']).toBe(generated.sessionId);
  });

  it('parseSseJsonLines 与 consumeOpenAiTextStream 支持跨 chunk 切行、思考增量、用量与容错', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const response = createStreamResponse([
      'event: message\ndata: {"model":"mimo-v2.6-pro-served","choices":[{"delta":{"reasoning_content":"先思',
      '考"}}]}\n\ndata: {broken-json}\ndata: {"choices":[{"delta":{"content":"你好"}}]}\n',
      'data: {"choices":[{"delta":{"content":"世界"}}],"usage":{"prompt_tokens":11,"completion_tokens":22,"total_tokens":33}}\ndata: [DONE]\n',
    ]);

    const generator = consumeOpenAiTextStream(response, 'mimo-v2.6-pro', 'MiMo');
    const yielded = [];
    let next = await generator.next();
    while (!next.done) {
      yielded.push(next.value);
      next = await generator.next();
    }

    expect(yielded).toEqual([
      { type: 'reasoning', delta: '先思考', model: 'mimo-v2.6-pro-served' },
      { type: 'content', delta: '你好' },
      { type: 'content', delta: '世界' },
    ]);
    expect(next.value).toEqual({
      text: '你好世界',
      usage: { promptTokens: 11, completionTokens: 22, totalTokens: 33 },
      model: 'mimo-v2.6-pro-served',
    });
    expect(warnSpy).toHaveBeenCalledOnce();
    warnSpy.mockRestore();
  });

  it('parseSseJsonLines 在无响应体时抛出带提供者标识的错误', async () => {
    const emptyResponse = new Response(null);
    Object.defineProperty(emptyResponse, 'body', { value: null });
    const iter = parseSseJsonLines(emptyResponse, 'OpenCode');
    await expect(iter.next()).rejects.toThrow('OpenCode 流式响应缺少响应体');
  });

  it('extractCompletionUsage、parseToolArgs 与 toOpenAiTools 处理边界输入', () => {
    expect(extractCompletionUsage()).toEqual({ promptTokens: 0, completionTokens: 0, totalTokens: 0 });
    expect(parseToolArgs('{"sceneId":"start"}')).toEqual({ sceneId: 'start' });
    expect(parseToolArgs('[1,2]')).toEqual({});
    expect(parseToolArgs('not-json')).toEqual({});

    const tools = toOpenAiTools([
      {
        name: 'getScene',
        description: '读取场景',
        parameters: { type: 'object', properties: { sceneId: { type: 'string' } }, required: ['sceneId'] },
      },
    ]);
    expect(tools).toEqual([
      {
        type: 'function',
        function: {
          name: 'getScene',
          description: '读取场景',
          parameters: { type: 'object', properties: { sceneId: { type: 'string' } }, required: ['sceneId'] },
        },
      },
    ]);
  });
});
