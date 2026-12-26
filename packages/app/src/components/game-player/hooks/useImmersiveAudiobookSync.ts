'use client';

import { useEffect, useMemo } from 'react';
import type { PlayableScene, RuntimeState } from '@roudanio/parser/src/types';
import type { AudiobookCue } from '@/lib/audiobook-types';
import { resolveCueMappings } from '../audiobook-highlight';

type ProseNode = Extract<PlayableScene['nodes'][number], { type: 'text' } | { type: 'dialogue' }>;

function isProseNode(node: PlayableScene['nodes'][number]): node is ProseNode {
  return node.type === 'text' || node.type === 'dialogue';
}

interface UseImmersiveAudiobookSyncOptions {
  currentScene: PlayableScene | undefined;
  runtimeState: RuntimeState;
  isPlaying: boolean;
  cues: AudiobookCue[];
  activeCue: AudiobookCue | null;
  activeCueIndex: number;
  textIndex: number;
  choicesRevealed: boolean;
  isAudioPlaying: boolean;
  setTextIndex: (index: number) => void;
  setChoicesRevealed: (revealed: boolean) => void;
  seekToCue: (cueIndex: number, autoStart?: boolean) => void;
}

/**
 * 沉浸式播放器的有声书-正文同步 Hook：
 * - 维护当前场景有序文本节点及其原始 `nodeIndex` 映射；
 * - 将 `activeCue` 映射到段落下标 / 选项节点；
 * - 语音推进到后续段落或选项时自动翻段、揭示选项；
 * - 手动推进段落时提供 `syncAudioToParagraph` 同步音频进度。
 */
export function useImmersiveAudiobookSync({
  currentScene,
  runtimeState,
  isPlaying,
  cues,
  activeCue,
  activeCueIndex,
  textIndex,
  choicesRevealed,
  isAudioPlaying,
  setTextIndex,
  setChoicesRevealed,
  seekToCue,
}: UseImmersiveAudiobookSyncOptions) {
  const textNodeEntries = useMemo(() => {
    if (!currentScene) return [];
    const entries: Array<{ node: ProseNode; nodeIndex: number }> = [];
    currentScene.nodes.forEach((node, nodeIndex) => {
      if (isProseNode(node)) entries.push({ node, nodeIndex });
    });
    return entries;
  }, [currentScene]);

  const textNodes = useMemo(() => textNodeEntries.map((entry) => entry.node), [textNodeEntries]);

  const cueMappings = useMemo(() => {
    if (!currentScene || cues.length === 0) return [];
    return resolveCueMappings(cues, currentScene.nodes, runtimeState);
  }, [currentScene, cues, runtimeState]);

  const activeMapping = useMemo(() => {
    if (activeCueIndex < 0) return null;
    return cueMappings.find((item) => item.cueIndex === activeCueIndex) ?? null;
  }, [cueMappings, activeCueIndex]);

  const activeParagraphIndex = useMemo(() => {
    if (!activeMapping) return null;
    const paragraphIdx = textNodeEntries.findIndex((entry) => entry.nodeIndex === activeMapping.nodeIndex);
    return paragraphIdx >= 0 ? paragraphIdx : null;
  }, [activeMapping, textNodeEntries]);

  useEffect(() => {
    if (!isPlaying || !activeMapping || !activeCue) return;
    if (activeParagraphIndex !== null && activeParagraphIndex > textIndex) {
      setTextIndex(activeParagraphIndex);
      return;
    }
    const node = currentScene?.nodes[activeMapping.nodeIndex];
    if (node?.type === 'choice') {
      if (textNodes.length > 0 && textIndex < textNodes.length - 1) {
        setTextIndex(textNodes.length - 1);
      }
      if (!choicesRevealed) {
        setChoicesRevealed(true);
      }
    }
  }, [
    isPlaying,
    activeMapping,
    activeCue,
    activeParagraphIndex,
    currentScene,
    textNodes.length,
    textIndex,
    choicesRevealed,
    setTextIndex,
    setChoicesRevealed,
  ]);

  function syncAudioToParagraph(nextTextIndex: number) {
    const targetNodeIndex = textNodeEntries[nextTextIndex]?.nodeIndex;
    if (targetNodeIndex === undefined) return;
    const nextCueMapping = cueMappings.find((item) => item.nodeIndex === targetNodeIndex);
    if (nextCueMapping && nextCueMapping.cueIndex !== activeCueIndex) {
      seekToCue(nextCueMapping.cueIndex, isAudioPlaying);
    }
  }

  return {
    textNodes,
    activeMapping,
    activeParagraphIndex,
    syncAudioToParagraph,
  };
}
