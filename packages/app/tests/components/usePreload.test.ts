import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import {
  buildPreloadUrl,
  extractMediaUrls,
  getNextSceneIds,
  collectPreloadUrls,
  usePreload,
  PRELOAD_WIDTH,
} from '@/components/game-player/usePreload';
import type { PlayableGame, PlayableScene, PlayableSceneNode } from '@roudanio/parser/src/types';

vi.mock('../../image-loader', () => ({
  default: ({ src, width }: { src: string; width: number }) => `/cdn-cgi/image/width=${width}/${src}`,
}));

function createMockGame(scenes: Record<string, PlayableScene>): PlayableGame {
  return {
    slug: 'test-game',
    title: '测试游戏',
    initialState: {},
    scenes,
    startSceneId: 'start',
  };
}

describe('extractMediaUrls', () => {
  it('应该从节点中提取图片 URL', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'static_image', url: 'https://example.com/a.jpg' },
      { type: 'ai_image', url: 'https://example.com/b.png' },
    ];

    const urls = extractMediaUrls(nodes);
    expect(urls).toEqual(['https://example.com/a.jpg', 'https://example.com/b.png']);
  });

  it('应该从节点中提取音频 URL', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'static_audio', url: 'https://example.com/a.mp3' },
      { type: 'ai_audio', audioType: 'sfx', url: 'https://example.com/b.wav' },
    ];

    const urls = extractMediaUrls(nodes);
    expect(urls).toEqual(['https://example.com/a.mp3', 'https://example.com/b.wav']);
  });

  it('应该从节点中提取视频 URL', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'static_video', url: 'https://example.com/a.mp4' },
      { type: 'ai_video', url: 'https://example.com/b.webm' },
    ];

    const urls = extractMediaUrls(nodes);
    expect(urls).toEqual(['https://example.com/a.mp4', 'https://example.com/b.webm']);
  });

  it('应该跳过没有 URL 的节点', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'ai_image' }, // 没有 URL
      { type: 'static_image', url: 'https://example.com/valid.jpg' },
    ];

    const urls = extractMediaUrls(nodes);
    expect(urls).toEqual(['https://example.com/valid.jpg']);
  });

  it('应该跳过非媒体节点', () => {
    const nodes: PlayableSceneNode[] = [
      { type: 'text', content: '文本内容' },
      { type: 'choice', text: '选项', nextSceneId: 'next' },
      { type: 'static_image', url: 'https://example.com/img.jpg' },
    ];

    const urls = extractMediaUrls(nodes);
    expect(urls).toEqual(['https://example.com/img.jpg']);
  });
});

describe('getNextSceneIds', () => {
  it('应该从选项中提取下一个场景 ID', () => {
    const scene: PlayableScene = {
      id: 'start',
      nodes: [
        { type: 'text', content: '开始' },
        { type: 'choice', text: '去A', nextSceneId: 'scene-a' },
        { type: 'choice', text: '去B', nextSceneId: 'scene-b' },
      ],
    };

    const ids = getNextSceneIds(scene);
    expect(ids).toEqual(['scene-a', 'scene-b']);
  });

  it('应该去重相同的场景 ID', () => {
    const scene: PlayableScene = {
      id: 'start',
      nodes: [
        { type: 'choice', text: '选项1', nextSceneId: 'same' },
        { type: 'choice', text: '选项2', nextSceneId: 'same' },
      ],
    };

    const ids = getNextSceneIds(scene);
    expect(ids).toEqual(['same']);
  });

  it('应该返回空数组当没有选项时', () => {
    const scene: PlayableScene = {
      id: 'end',
      nodes: [{ type: 'text', content: '结束' }],
    };

    const ids = getNextSceneIds(scene);
    expect(ids).toEqual([]);
  });

  it('应该收集块级重定向指向的场景（终局分流也预加载）', () => {
    const scene: PlayableScene = {
      id: 'resolve',
      nodes: [
        { type: 'choice', text: '去A', nextSceneId: 'scene-a' },
        { type: 'redirect', nextSceneId: 'end_he' },
        { type: 'redirect', nextSceneId: 'end_be', condition: 'flag' },
      ],
    };

    expect(getNextSceneIds(scene)).toEqual(['scene-a', 'end_he', 'end_be']);
  });
});

describe('buildPreloadUrl', () => {
  it('预加载与显示层同源（1280 档变换 URL），避免缓存 key 错位白预', () => {
    expect(PRELOAD_WIDTH).toBe(1280);
    expect(buildPreloadUrl('https://i.muistory.com/images/1/cover.png')).toBe(
      '/cdn-cgi/image/width=1280/https://i.muistory.com/images/1/cover.png',
    );
  });
});

describe('collectPreloadUrls', () => {
  it('应该收集下一个场景的媒体 URL', () => {
    const scenes: Record<string, PlayableScene> = {
      start: {
        id: 'start',
        nodes: [{ type: 'choice', text: '去A', nextSceneId: 'scene-a' }],
      },
      'scene-a': {
        id: 'scene-a',
        nodes: [{ type: 'static_image', url: 'https://example.com/a.jpg' }],
      },
    };

    const game = createMockGame(scenes);
    const processedScenes = new Set<string>();
    const preloadedUrls = new Set<string>();

    const urls = collectPreloadUrls(game, 'start', processedScenes, preloadedUrls);
    expect(urls).toEqual(['https://example.com/a.jpg']);
  });

  it('应该跳过已处理的场景', () => {
    const scenes: Record<string, PlayableScene> = {
      start: {
        id: 'start',
        nodes: [{ type: 'choice', text: '去A', nextSceneId: 'scene-a' }],
      },
      'scene-a': {
        id: 'scene-a',
        nodes: [{ type: 'static_image', url: 'https://example.com/a.jpg' }],
      },
    };

    const game = createMockGame(scenes);
    const processedScenes = new Set<string>(['start']); // 已处理
    const preloadedUrls = new Set<string>();

    const urls = collectPreloadUrls(game, 'start', processedScenes, preloadedUrls);
    expect(urls).toEqual([]);
  });

  it('应该跳过已预加载的 URL', () => {
    const scenes: Record<string, PlayableScene> = {
      start: {
        id: 'start',
        nodes: [{ type: 'choice', text: '去A', nextSceneId: 'scene-a' }],
      },
      'scene-a': {
        id: 'scene-a',
        nodes: [
          { type: 'static_image', url: 'https://example.com/a.jpg' },
          { type: 'static_image', url: 'https://example.com/b.jpg' },
        ],
      },
    };

    const game = createMockGame(scenes);
    const processedScenes = new Set<string>();
    const preloadedUrls = new Set<string>(['https://example.com/a.jpg']); // 已预加载

    const urls = collectPreloadUrls(game, 'start', processedScenes, preloadedUrls);
    expect(urls).toEqual(['https://example.com/b.jpg']);
  });

  it('应该去重相同的 URL', () => {
    const scenes: Record<string, PlayableScene> = {
      start: {
        id: 'start',
        nodes: [
          { type: 'choice', text: '去A', nextSceneId: 'scene-a' },
          { type: 'choice', text: '去B', nextSceneId: 'scene-b' },
        ],
      },
      'scene-a': {
        id: 'scene-a',
        nodes: [{ type: 'static_image', url: 'https://example.com/same.jpg' }],
      },
      'scene-b': {
        id: 'scene-b',
        nodes: [{ type: 'static_image', url: 'https://example.com/same.jpg' }],
      },
    };

    const game = createMockGame(scenes);
    const processedScenes = new Set<string>();
    const preloadedUrls = new Set<string>();

    const urls = collectPreloadUrls(game, 'start', processedScenes, preloadedUrls);
    expect(urls).toEqual(['https://example.com/same.jpg']);
  });

  it('应该处理不存在的场景', () => {
    const scenes: Record<string, PlayableScene> = {};
    const game = createMockGame(scenes);
    const processedScenes = new Set<string>();
    const preloadedUrls = new Set<string>();

    const urls = collectPreloadUrls(game, 'non-existent', processedScenes, preloadedUrls);
    expect(urls).toEqual([]);
  });
});

describe('usePreload enabled 开关', () => {
  const OriginalImage = globalThis.Image;
  let loadedSrcs: string[];

  beforeEach(() => {
    loadedSrcs = [];
    class MockImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(val: string) {
        loadedSrcs.push(val);
      }
    }
    vi.stubGlobal('Image', MockImage);
  });

  afterEach(() => {
    vi.stubGlobal('Image', OriginalImage);
  });

  it('enabled 为 false 时不触发预加载，切为 true 后才预加载', () => {
    const game = createMockGame({
      start: {
        id: 'start',
        nodes: [{ type: 'choice', text: '去A', nextSceneId: 'scene-a' }],
      },
      'scene-a': {
        id: 'scene-a',
        nodes: [{ type: 'static_image', url: 'https://i.muistory.com/a.jpg' }],
      },
    });

    const { rerender } = renderHook(({ enabled }) => usePreload(game, 'start', enabled), {
      initialProps: { enabled: false },
    });

    expect(loadedSrcs).toEqual([]);

    rerender({ enabled: true });

    expect(loadedSrcs).toEqual(['/cdn-cgi/image/width=1280/https://i.muistory.com/a.jpg']);
  });
});
