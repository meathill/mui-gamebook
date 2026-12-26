import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { PlayableGame, PlayableSceneNode } from '@roudanio/parser/src/types';
import type { AudiobookCue } from '@/lib/audiobook-types';
import {
  formatAudioTime,
  highlightReactChildren,
  orderAudiobookChapters,
  resolveCueMappings,
} from '@/components/game-player/audiobook-highlight';

describe('resolveCueMappings', () => {
  it('优先使用 cue 自带的 nodeIndex 并计算节点内重复句出现序号', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'text', content: '等等。他回头看。等等。' },
      { type: 'choice', text: '上前查看', nextSceneId: 'next' },
    ];
    const cues: AudiobookCue[] = [
      { nodeIndex: 0, nodeType: 'text', speaker: 'narrator', voice: 'v', text: '等等。' },
      { nodeIndex: 0, nodeType: 'text', speaker: 'narrator', voice: 'v', text: '他回头看。' },
      { nodeIndex: 0, nodeType: 'text', speaker: 'narrator', voice: 'v', text: '等等。' },
      { nodeIndex: 1, nodeType: 'choice', nextSceneId: 'next', speaker: 'narrator', voice: 'v', text: '上前查看' },
    ];

    expect(resolveCueMappings(cues, nodes)).toEqual([
      { cueIndex: 0, nodeIndex: 0, occurrenceInNode: 0 },
      { cueIndex: 1, nodeIndex: 0, occurrenceInNode: 0 },
      { cueIndex: 2, nodeIndex: 0, occurrenceInNode: 1 },
      { cueIndex: 3, nodeIndex: 1, occurrenceInNode: 0 },
    ]);
  });

  it('无 nodeIndex 的历史旧数据（如 amulet）按顺序游标准确推导节点与出现序号', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'text', content: '第一句。第二句。' },
      { type: 'dialogue', speaker: 'mom', content: '快回来。' },
      { type: 'choice', text: '答应她', nextSceneId: 'end' },
    ];
    const legacyCues: AudiobookCue[] = [
      { speaker: 'narrator', voice: 'v', text: '第一句。' },
      { speaker: 'narrator', voice: 'v', text: '第二句。' },
      { speaker: 'mom', voice: 'v', text: '快回来。' },
      { speaker: 'narrator', voice: 'v', text: '答应她' },
    ];

    expect(resolveCueMappings(legacyCues, nodes)).toEqual([
      { cueIndex: 0, nodeIndex: 0, occurrenceInNode: 0 },
      { cueIndex: 1, nodeIndex: 0, occurrenceInNode: 0 },
      { cueIndex: 2, nodeIndex: 1, occurrenceInNode: 0 },
      { cueIndex: 3, nodeIndex: 2, occurrenceInNode: 0 },
    ]);
  });
});

describe('highlightReactChildren', () => {
  it('能够跨越 strong 等行内元素高亮目标句子', () => {
    const children = (
      <>
        他推开门，看见
        <strong>一盏微弱的灯</strong>
        在风中摇曳。
      </>
    );
    const wrapped = highlightReactChildren(children, '看见一盏微弱的灯在风中', 0, 'hl');
    const { container } = render(<p>{wrapped}</p>);

    const marks = Array.from(container.querySelectorAll('mark[data-audiobook-active="true"]'));
    expect(marks.map((m) => m.textContent).join('')).toBe('看见一盏微弱的灯在风中');
    expect(container.querySelector('strong mark')).not.toBeNull();
  });

  it('准确高亮第二次出现的相同句子', () => {
    const wrapped = highlightReactChildren('你好。世界。你好。', '你好。', 1, 'hl');
    const { container } = render(<p>{wrapped}</p>);

    expect(container.querySelector('p')?.innerHTML).toBe(
      '你好。世界。<mark data-audiobook-active="true" class="hl">你好。</mark>',
    );
  });
});

describe('orderAudiobookChapters', () => {
  it('从 startSceneId 做 BFS 排序并把孤立有声场景追加到末尾', () => {
    const game: PlayableGame = {
      slug: 'demo',
      title: 'Demo',
      initialState: {},
      startSceneId: 'start',
      scenes: {
        start: {
          id: 'start',
          nodes: [
            { type: 'text', content: '**序幕**：风吹过院子。' },
            { type: 'choice', text: '进入左门', nextSceneId: 'left' },
            { type: 'choice', text: '进入右门', nextSceneId: 'right' },
          ],
        },
        left: {
          id: 'left',
          nodes: [
            { type: 'text', content: '左边的密室。' },
            { type: 'choice', text: '无音频分支', nextSceneId: 'silent' },
          ],
        },
        right: { id: 'right', nodes: [{ type: 'text', content: '右边的花园。' }] },
        silent: { id: 'silent', nodes: [{ type: 'text', content: '没有声音。' }] },
        orphan: { id: 'orphan', nodes: [{ type: 'text', content: '隐藏番外。' }] },
      },
    };

    const chapters = orderAudiobookChapters(game, ['orphan', 'right', 'start', 'left'], { start: 12000 });
    expect(chapters.map((c) => c.sceneId)).toEqual(['start', 'left', 'right', 'orphan']);
    expect(chapters[0].title).toBe('序幕：风吹过院子。');
    expect(chapters[0].durationMs).toBe(12000);
    expect(chapters[1].choices).toEqual([{ text: '无音频分支', nextSceneId: 'silent', isAvailable: false }]);
  });

  it('startSceneId 未指定时回退到 start 场景作为 BFS 起点（兼容线上 amulet）', () => {
    const game: PlayableGame = {
      slug: 'amulet',
      title: '平安符',
      initialState: {},
      scenes: {
        start: {
          id: 'start',
          nodes: [
            { type: 'text', content: '又是这片院子。' },
            { type: 'choice', text: '继续', nextSceneId: 'bathroom_mirror' },
          ],
        },
        bathroom_mirror: {
          id: 'bathroom_mirror',
          nodes: [{ type: 'text', content: '镜子里的影像。' }],
        },
      },
    };

    const chapters = orderAudiobookChapters(game, ['bathroom_mirror', 'start']);
    expect(chapters.map((c) => c.sceneId)).toEqual(['start', 'bathroom_mirror']);
  });
});

describe('formatAudioTime', () => {
  it('格式化毫秒时间为 mm:ss', () => {
    expect(formatAudioTime(0)).toBe('00:00');
    expect(formatAudioTime(65000)).toBe('01:05');
    expect(formatAudioTime(600500)).toBe('10:00');
    expect(formatAudioTime(-100)).toBe('00:00');
  });
});
