import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { interpolateVariables } from '@mui-gamebook/site-common/utils';
import type { PlayableGame, PlayableSceneNode, RuntimeState } from '@roudanio/parser/src/types';
import type { AudiobookCue } from '@/lib/audiobook-types';

/** cue 在当前场景 nodes 数组中的定位结果 */
export interface ResolvedCueMapping {
  cueIndex: number;
  nodeIndex: number;
  /** 该 cue.text 在目标节点渲染文本中的第几次出现（0-based） */
  occurrenceInNode: number;
}

/** 独立听书页使用的有序章节信息 */
export interface OrderedAudiobookChapter {
  sceneId: string;
  order: number;
  title: string;
  durationMs?: number;
  imageUrl?: string;
  choices: Array<{
    text: string;
    nextSceneId: string;
    isAvailable: boolean;
  }>;
}

function getNodePlainText(node: PlayableSceneNode, runtimeState?: RuntimeState): string | null {
  let raw: string | null = null;
  if (node.type === 'text' || node.type === 'dialogue') {
    raw = node.content;
  } else if (node.type === 'choice') {
    raw = node.text;
  }
  if (raw === null) return null;
  return runtimeState ? interpolateVariables(raw, runtimeState) : raw;
}

function stripMarkdownSyntax(text: string): string {
  return text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~#>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 将场景的 cues 映射到 `scene.nodes` 下标及节点内出现序号。
 * - 若 cue 自带合法 `nodeIndex`：直接使用，并按同节点内相同文本统计 `occurrenceInNode`；
 * - 若历史数据缺失 `nodeIndex`（如线上 amulet）：用单调游标 `(nodeCursor, charCursor)` 依次匹配。
 */
export function resolveCueMappings(
  cues: readonly AudiobookCue[],
  nodes: readonly PlayableSceneNode[],
  runtimeState?: RuntimeState,
): ResolvedCueMapping[] {
  const mappings: ResolvedCueMapping[] = [];
  const nodeTexts = nodes.map((node) => getNodePlainText(node, runtimeState));
  const nodePlainTexts = nodeTexts.map((text) => (text === null ? null : stripMarkdownSyntax(text)));

  const perNodeTextCursor = new Map<number, number>();
  let fallbackNodeCursor = 0;
  let fallbackCharCursor = 0;

  for (let cueIndex = 0; cueIndex < cues.length; cueIndex++) {
    const cue = cues[cueIndex];
    const query = cue.text.trim();
    if (!query) continue;

    if (typeof cue.nodeIndex === 'number' && cue.nodeIndex >= 0 && cue.nodeIndex < nodes.length) {
      const nodeIndex = cue.nodeIndex;
      const targetText = nodePlainTexts[nodeIndex] ?? '';
      const startPos = perNodeTextCursor.get(nodeIndex) ?? 0;
      const foundPos = targetText.indexOf(query, startPos);

      let occurrenceInNode = 0;
      if (foundPos !== -1) {
        let scan = 0;
        while (scan < foundPos) {
          const hit = targetText.indexOf(query, scan);
          if (hit === -1 || hit >= foundPos) break;
          occurrenceInNode++;
          scan = hit + query.length;
        }
        perNodeTextCursor.set(nodeIndex, foundPos + query.length);
      }

      mappings.push({ cueIndex, nodeIndex, occurrenceInNode });
      continue;
    }

    // 回退路径：无 nodeIndex 的历史旧数据（如 amulet）
    let matchedNode = -1;
    let matchedPos = -1;

    for (let ni = fallbackNodeCursor; ni < nodes.length; ni++) {
      const candidate = nodePlainTexts[ni];
      if (!candidate) continue;
      const startAt = ni === fallbackNodeCursor ? fallbackCharCursor : 0;
      const pos = candidate.indexOf(query, startAt);
      if (pos !== -1) {
        matchedNode = ni;
        matchedPos = pos;
        break;
      }
    }

    if (matchedNode !== -1) {
      const targetText = nodePlainTexts[matchedNode] ?? '';
      let occurrenceInNode = 0;
      let scan = 0;
      while (scan < matchedPos) {
        const hit = targetText.indexOf(query, scan);
        if (hit === -1 || hit >= matchedPos) break;
        occurrenceInNode++;
        scan = hit + query.length;
      }
      mappings.push({ cueIndex, nodeIndex: matchedNode, occurrenceInNode });
      fallbackNodeCursor = matchedNode;
      fallbackCharCursor = matchedPos + query.length;
    }
  }

  return mappings;
}

function collectPlainText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(collectPlainText).join('');
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return collectPlainText(node.props.children);
  }
  return '';
}

function findNthOccurrence(text: string, query: string, occurrenceIndex: number): number {
  let start = 0;
  for (let i = 0; i <= occurrenceIndex; i++) {
    const idx = text.indexOf(query, start);
    if (idx === -1) return -1;
    if (i === occurrenceIndex) return idx;
    start = idx + query.length;
  }
  return -1;
}

function sliceAndMarkNode(
  node: ReactNode,
  rangeStart: number,
  rangeEnd: number,
  cursor: { pos: number },
  markClassName: string,
  keyPrefix: string,
): ReactNode {
  if (typeof node === 'string' || typeof node === 'number') {
    const str = String(node);
    const nodeStart = cursor.pos;
    const nodeEnd = nodeStart + str.length;
    cursor.pos = nodeEnd;

    if (nodeEnd <= rangeStart || nodeStart >= rangeEnd) {
      return node;
    }

    const localStart = Math.max(0, rangeStart - nodeStart);
    const localEnd = Math.min(str.length, rangeEnd - nodeStart);
    const parts: ReactNode[] = [];

    if (localStart > 0) parts.push(str.slice(0, localStart));
    parts.push(
      <mark
        key={`${keyPrefix}-mark-${nodeStart}`}
        data-audiobook-active="true"
        className={markClassName}>
        {str.slice(localStart, localEnd)}
      </mark>,
    );
    if (localEnd < str.length) parts.push(str.slice(localEnd));

    return parts.length === 1 ? parts[0] : parts;
  }

  if (Array.isArray(node)) {
    return Children.map(node, (child, idx) =>
      sliceAndMarkNode(child, rangeStart, rangeEnd, cursor, markClassName, `${keyPrefix}-${idx}`),
    );
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    const nextChildren = sliceAndMarkNode(
      node.props.children,
      rangeStart,
      rangeEnd,
      cursor,
      markClassName,
      `${keyPrefix}-el`,
    );
    return cloneElement(node as ReactElement<{ children?: ReactNode }>, undefined, nextChildren);
  }

  return node;
}

/**
 * 在 ReactMarkdown 子节点树中按扁平纯文本匹配第 `occurrenceIndex` 次 `query`，
 * 并把命中范围（即使跨越 strong/em/a 等行内标签）包进 `<mark data-audiobook-active="true">`。
 */
export function highlightReactChildren(
  children: ReactNode,
  query: string,
  occurrenceIndex: number,
  markClassName: string,
): ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return children;

  const flatText = collectPlainText(children);
  const start = findNthOccurrence(flatText, trimmed, occurrenceIndex);
  if (start === -1) return children;

  const end = start + trimmed.length;
  return sliceAndMarkNode(children, start, end, { pos: 0 }, markClassName, 'ab');
}

function extractChapterTitle(scene: PlayableGame['scenes'][string], sceneId: string): string {
  for (const node of scene.nodes) {
    if (node.type === 'text' || node.type === 'dialogue') {
      const cleaned = stripMarkdownSyntax(node.content);
      if (cleaned.length > 0) {
        return cleaned.length > 28 ? `${cleaned.slice(0, 28)}…` : cleaned;
      }
    }
  }
  return sceneId;
}

function extractSceneImageUrl(scene: PlayableGame['scenes'][string]): string | undefined {
  for (const node of scene.nodes) {
    if ((node.type === 'static_image' || node.type === 'ai_image') && 'url' in node && node.url) {
      return node.url;
    }
  }
  return undefined;
}

/**
 * 从 `game.startSceneId` 出发做 BFS 排序可听章节，孤立的有声场景追加到末尾。
 */
export function orderAudiobookChapters(
  game: PlayableGame,
  availableSceneIds: readonly string[],
  chapterDurations: Record<string, number> = {},
): OrderedAudiobookChapter[] {
  const availableSet = new Set(availableSceneIds);
  const visited = new Set<string>();
  const orderedIds: string[] = [];
  const queue: string[] = [];

  const rootSceneId =
    game.startSceneId && game.scenes[game.startSceneId]
      ? game.startSceneId
      : game.scenes.start
        ? 'start'
        : Object.keys(game.scenes)[0];

  if (rootSceneId && game.scenes[rootSceneId]) {
    queue.push(rootSceneId);
    visited.add(rootSceneId);
  }

  while (queue.length > 0) {
    const sceneId = queue.shift() as string;
    const scene = game.scenes[sceneId];
    if (!scene) continue;

    if (availableSet.has(sceneId)) {
      orderedIds.push(sceneId);
    }

    for (const node of scene.nodes) {
      const targetId =
        node.type === 'choice'
          ? node.nextSceneId
          : node.type === 'redirect' && 'nextSceneId' in node
            ? (node.nextSceneId as string | undefined)
            : undefined;
      if (targetId && !visited.has(targetId) && game.scenes[targetId]) {
        visited.add(targetId);
        queue.push(targetId);
      }
    }
  }

  // 追加未从起点可达但有音频的孤立场景
  for (const sceneId of availableSceneIds) {
    if (!orderedIds.includes(sceneId) && game.scenes[sceneId]) {
      orderedIds.push(sceneId);
    }
  }

  return orderedIds.map((sceneId, index) => {
    const scene = game.scenes[sceneId];
    const choices = scene.nodes
      .filter((node): node is Extract<PlayableSceneNode, { type: 'choice' }> => node.type === 'choice')
      .map((node) => ({
        text: stripMarkdownSyntax(node.text),
        nextSceneId: node.nextSceneId,
        isAvailable: availableSet.has(node.nextSceneId),
      }));

    return {
      sceneId,
      order: index + 1,
      title: extractChapterTitle(scene, sceneId),
      durationMs: chapterDurations[sceneId],
      imageUrl: extractSceneImageUrl(scene),
      choices,
    };
  });
}

/** 格式化毫秒时间为 `mm:ss` */
export function formatAudioTime(ms: number): string {
  const safeMs = Number.isFinite(ms) && ms > 0 ? ms : 0;
  const totalSeconds = Math.floor(safeMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
