'use client';

import { useMemo } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import { useTranslations } from 'next-intl';
import type { PlayableCharacter, PlayableSceneNode, RuntimeState } from '@roudanio/parser/src/types';
import { evaluateCondition, interpolateVariables, resolveSpeakerName } from '@mui-gamebook/site-common/utils';
import { SpeakerHighIcon } from '@phosphor-icons/react';
import type { AudiobookCue } from '@/lib/audiobook-types';
import AudioControls from './AudioControls';
import { highlightReactChildren, resolveCueMappings } from './audiobook-highlight';
import MiniGamePlayer from './MiniGamePlayer';
import type { UseAudioPlayerReturn } from './useAudioPlayer';

interface SceneNodesProps {
  nodes: PlayableSceneNode[];
  characters?: Record<string, PlayableCharacter>;
  runtimeState: RuntimeState;
  hasMinigame: boolean;
  minigameCompleted: boolean;
  hasReadAll: boolean;
  hasImage: boolean;
  audioPlayer: UseAudioPlayerReturn;
  cues?: AudiobookCue[];
  activeCue?: AudiobookCue | null;
  activeCueIndex?: number;
  onChoice: (nextSceneId: string, setInstruction?: string, choiceIndex?: number) => void;
  onMiniGameComplete: (updatedVars: Record<string, number | string | boolean>) => void;
}

function buildHighlightComponents(query: string, occurrenceIndex: number, hasImage: boolean): Components {
  const markClassName = hasImage
    ? 'rounded bg-amber-400/35 px-0.5 text-amber-50 sm:bg-amber-200/80 sm:text-amber-950 transition-colors'
    : 'rounded bg-amber-200/80 px-0.5 text-amber-950 transition-colors';

  return {
    p: ({ node: _node, children, ...props }) => (
      <p {...props}>{highlightReactChildren(children, query, occurrenceIndex, markClassName)}</p>
    ),
    li: ({ node: _node, children, ...props }) => (
      <li {...props}>{highlightReactChildren(children, query, occurrenceIndex, markClassName)}</li>
    ),
    blockquote: ({ node: _node, children, ...props }) => (
      <blockquote {...props}>{highlightReactChildren(children, query, occurrenceIndex, markClassName)}</blockquote>
    ),
  };
}

/**
 * 渲染当前场景的节点列表（文字/对话/小游戏/选项），并支持有声书逐句同步高亮
 */
export default function SceneNodes({
  nodes,
  characters,
  runtimeState,
  hasMinigame,
  minigameCompleted,
  hasReadAll,
  hasImage,
  audioPlayer,
  cues,
  activeCue,
  activeCueIndex = -1,
  onChoice,
  onMiniGameComplete,
}: SceneNodesProps) {
  const t = useTranslations('game');

  const activeMapping = useMemo(() => {
    if (!cues || cues.length === 0 || activeCueIndex < 0 || !activeCue) return null;
    const mappings = resolveCueMappings(cues, nodes, runtimeState);
    return mappings.find((item) => item.cueIndex === activeCueIndex) ?? null;
  }, [cues, nodes, runtimeState, activeCueIndex, activeCue]);

  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case 'text': {
            const hasTextAudio = 'audio_url' in node && !!node.audio_url;
            const isHighlightedNode = activeMapping?.nodeIndex === index && !!activeCue;
            const markdownComponents = isHighlightedNode
              ? buildHighlightComponents(activeCue.text, activeMapping.occurrenceInNode, hasImage)
              : undefined;
            return (
              <div
                key={index}
                className="sm:space-y-2">
                <div className={`prose prose-lg max-w-none ${hasImage ? 'prose-invert sm:prose-gray' : 'prose-gray'}`}>
                  <ReactMarkdown components={markdownComponents}>
                    {interpolateVariables(node.content, runtimeState)}
                  </ReactMarkdown>
                </div>
                {hasTextAudio && (
                  <AudioControls
                    audioPlayer={audioPlayer}
                    hasAudio={hasTextAudio}
                  />
                )}
              </div>
            );
          }

          case 'dialogue': {
            const character = characters?.[node.speaker];
            const speakerName = resolveSpeakerName(node.speaker, characters);
            const hasDialogueAudio = 'audio_url' in node && !!node.audio_url;
            const isHighlightedNode = activeMapping?.nodeIndex === index && !!activeCue;
            const markdownComponents = isHighlightedNode
              ? buildHighlightComponents(activeCue.text, activeMapping.occurrenceInNode, hasImage)
              : undefined;
            return (
              <div
                key={index}
                className="flex items-start gap-3">
                {character?.image_url && (
                  <img
                    src={character.image_url}
                    alt={speakerName}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0 border border-amber-200"
                  />
                )}
                <div className="flex-1 sm:space-y-1">
                  <div
                    className={`text-sm font-semibold ${hasImage ? 'text-orange-200 sm:text-orange-700' : 'text-orange-700'}`}>
                    {speakerName}
                    {node.emotion && <span className="ml-2 text-xs font-normal opacity-70">（{node.emotion}）</span>}
                  </div>
                  <div
                    className={`prose prose-lg max-w-none ${hasImage ? 'prose-invert sm:prose-gray' : 'prose-gray'}`}>
                    <ReactMarkdown components={markdownComponents}>
                      {interpolateVariables(node.content, runtimeState)}
                    </ReactMarkdown>
                  </div>
                  {hasDialogueAudio && (
                    <AudioControls
                      audioPlayer={audioPlayer}
                      hasAudio={hasDialogueAudio}
                    />
                  )}
                </div>
              </div>
            );
          }

          case 'static_image':
          case 'ai_image':
            return null;

          case 'minigame':
            if (!node.url) return null;
            return (
              <MiniGamePlayer
                key={index}
                url={node.url}
                variables={node.variables || []}
                runtimeState={runtimeState}
                onComplete={onMiniGameComplete}
              />
            );

          case 'choice': {
            if (hasMinigame && !minigameCompleted) {
              return null;
            }
            if (!evaluateCondition(node.condition, runtimeState)) {
              return null;
            }
            const hasChoiceAudio = 'audio_url' in node && !!node.audio_url;
            const gatedByReadAll = !hasReadAll && hasImage;
            const isHighlightedChoice = activeMapping?.nodeIndex === index;
            return (
              <button
                key={index}
                data-audiobook-active={isHighlightedChoice ? 'true' : undefined}
                className={`w-full text-left px-4 py-2 sm:py-4 border-2 rounded-xl transition-all group shadow-sm hover:shadow-md ${gatedByReadAll ? 'hidden sm:flex' : 'flex'} items-center gap-3 ${
                  isHighlightedChoice
                    ? 'ring-2 ring-orange-400 border-orange-400 bg-orange-50/95'
                    : hasImage
                      ? 'bg-white/90 backdrop-blur-sm border-white/50 hover:bg-white hover:border-orange-400 sm:bg-transparent sm:backdrop-blur-none sm:border-amber-100'
                      : 'border-amber-100'
                } hover:border-orange-400 hover:bg-orange-50`}
                onClick={() => onChoice(node.nextSceneId, node.set, index)}>
                {hasChoiceAudio && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      audioPlayer.play((node as { audio_url: string }).audio_url);
                    }}
                    className="p-2 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-600 transition-colors flex-shrink-0"
                    title={t('playVoice')}>
                    <SpeakerHighIcon size={16} />
                  </button>
                )}
                <span className="font-medium text-amber-800 group-hover:text-orange-700 text-lg flex-1">
                  {interpolateVariables(node.text, runtimeState)}
                </span>
              </button>
            );
          }

          default:
            return null;
        }
      })}
    </>
  );
}
