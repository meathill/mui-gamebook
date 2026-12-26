import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PlayableScene, PlayableSceneNode } from '@roudanio/parser/src/types';
import {
  findCueIndexAtTime,
  normalizeAudiobookScene,
  type AudiobookCue,
  type AudiobookSceneData,
} from '@/lib/audiobook-types';
import { useAudioPlayer, type UseAudioPlayerReturn } from '../useAudioPlayer';

interface UseSceneAudiobookOptions {
  slug: string;
  currentSceneId: string;
  currentScene: PlayableScene | undefined;
  /** 只有真正在游戏里才播放，标题页不发请求 */
  isPlaying: boolean;
  getSceneAudioUrl: (nodes: PlayableSceneNode[]) => string | undefined;
  /** 加载完成后是否自动起播（默认 true） */
  autoPlay?: boolean;
  /** 整个场景/章节自然播放完毕时的回调 */
  onChapterEnded?: () => void;
}

export interface UseSceneAudiobookReturn {
  audioPlayer: UseAudioPlayerReturn;
  hasAudioThisScene: boolean;
  isLoading: boolean;
  sceneAudio: AudiobookSceneData | null;
  cues: AudiobookCue[];
  activeCue: AudiobookCue | null;
  activeCueIndex: number;
  /** 当前在整个章节内的播放进度（毫秒） */
  currentTimeMs: number;
  /** 整个章节的总时长（毫秒）；无精确时长时为 0 */
  durationMs: number;
  seekToCue: (cueIndex: number, autoStart?: boolean) => void;
  seekToMs: (ms: number) => void;
  playbackRate: number;
  setPlaybackRate: (rate: number) => void;
}

/**
 * 统一场景语音播放引擎：
 * 1. 整章单文件模式（CLI 拼接 MP3，`sceneAudio.url` 存在）：靠 `timeupdate` + `findCueIndexAtTime` 驱动高亮；
 * 2. 逐句多 clip 模式（在线生成 / 历史 `clips[]`，每条 cue 自带 `url`）：靠 `onEnded` 逐句推进并暴露 `activeCueIndex`；
 * 3. 无有声书时回退旧的单条 `audio_url`。
 */
export function useSceneAudiobook({
  slug,
  currentSceneId,
  currentScene,
  isPlaying,
  getSceneAudioUrl,
  autoPlay = true,
  onChapterEnded,
}: UseSceneAudiobookOptions): UseSceneAudiobookReturn {
  const sceneAudioRef = useRef<AudiobookSceneData | null>(null);
  const clipIndexRef = useRef(0);
  const autoPlayRef = useRef(autoPlay);
  const onChapterEndedRef = useRef(onChapterEnded);
  autoPlayRef.current = autoPlay;
  onChapterEndedRef.current = onChapterEnded;

  const [sceneAudio, setSceneAudio] = useState<AudiobookSceneData | null>(null);
  const [hasAudioThisScene, setHasAudioThisScene] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCueIndex, setActiveCueIndex] = useState(-1);

  const handleEnded = useCallback(() => {
    const data = sceneAudioRef.current;
    if (!data) {
      onChapterEndedRef.current?.();
      return;
    }

    // 整章单文件模式：播完就是整章结束
    if (data.url) {
      onChapterEndedRef.current?.();
      return;
    }

    // 逐句多 clip 模式：推进下一句
    const nextIndex = clipIndexRef.current + 1;
    if (nextIndex < data.cues.length && data.cues[nextIndex].url) {
      clipIndexRef.current = nextIndex;
      setActiveCueIndex(nextIndex);
      audioPlayer.play(data.cues[nextIndex].url as string);
    } else {
      onChapterEndedRef.current?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTimeUpdate = useCallback((timeMs: number) => {
    const data = sceneAudioRef.current;
    if (!data?.url) return;
    const matched = findCueIndexAtTime(data.cues, timeMs);
    if (matched !== -1 && matched !== clipIndexRef.current) {
      clipIndexRef.current = matched;
      setActiveCueIndex(matched);
    }
  }, []);

  const audioPlayer = useAudioPlayer({
    onEnded: handleEnded,
    onTimeUpdate: handleTimeUpdate,
  });

  useEffect(() => {
    if (!isPlaying || !currentScene || !currentSceneId) return;

    let cancelled = false;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    audioPlayer.stop();
    sceneAudioRef.current = null;
    clipIndexRef.current = 0;
    setSceneAudio(null);
    setHasAudioThisScene(false);
    setActiveCueIndex(-1);
    setIsLoading(true);

    function playClassicAudio() {
      if (cancelled || !currentScene) return;
      const audioUrl = getSceneAudioUrl(currentScene.nodes);
      if (audioUrl) {
        setHasAudioThisScene(true);
        if (autoPlayRef.current) {
          startTimer = setTimeout(() => {
            if (!cancelled) audioPlayer.play(audioUrl);
          }, 500);
        }
      }
      setIsLoading(false);
    }

    async function loadAudiobook() {
      try {
        const res = await fetch(`/api/games/${slug}/audiobook/${encodeURIComponent(currentSceneId)}`);
        if (cancelled) return;
        if (res.ok) {
          const raw = await res.json();
          const normalized = normalizeAudiobookScene(raw);
          if (!cancelled && normalized && normalized.cues.length > 0) {
            sceneAudioRef.current = normalized;
            clipIndexRef.current = 0;
            setSceneAudio(normalized);
            setHasAudioThisScene(true);
            setActiveCueIndex(0);
            setIsLoading(false);

            const initialUrl = normalized.url ?? normalized.cues[0].url;
            if (initialUrl && autoPlayRef.current) {
              startTimer = setTimeout(() => {
                if (!cancelled) audioPlayer.play(initialUrl);
              }, 500);
            }
            return;
          }
        }
      } catch {
        // 网络错误等同于"这个场景还没有有声书"，走下面的回退逻辑
      }
      playClassicAudio();
    }

    loadAudiobook();

    return () => {
      cancelled = true;
      if (startTimer) clearTimeout(startTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, currentSceneId, isPlaying]);

  const seekToCue = useCallback(
    (cueIndex: number, autoStart = true) => {
      const data = sceneAudioRef.current;
      if (!data || cueIndex < 0 || cueIndex >= data.cues.length) return;
      const targetCue = data.cues[cueIndex];
      clipIndexRef.current = cueIndex;
      setActiveCueIndex(cueIndex);

      if (data.url) {
        const startMs = targetCue.startMs ?? 0;
        if (audioPlayer.currentUrl === data.url && !autoStart) {
          audioPlayer.seek(startMs);
        } else if (audioPlayer.currentUrl === data.url && (audioPlayer.isPlaying || audioPlayer.isPaused)) {
          audioPlayer.seek(startMs);
          if (audioPlayer.isPaused && autoStart) audioPlayer.resume();
        } else if (autoStart) {
          audioPlayer.play(data.url, { startMs });
        }
        return;
      }

      if (targetCue.url && autoStart) {
        audioPlayer.play(targetCue.url);
      }
    },
    [audioPlayer],
  );

  const seekToMs = useCallback(
    (ms: number) => {
      const data = sceneAudioRef.current;
      if (!data) {
        audioPlayer.seek(ms);
        return;
      }

      if (data.url) {
        audioPlayer.seek(ms);
        const matched = findCueIndexAtTime(data.cues, ms);
        if (matched !== -1) {
          clipIndexRef.current = matched;
          setActiveCueIndex(matched);
        }
        return;
      }

      // 逐句模式：先按精确 startMs/endMs 找目标句；没有时间戳则跳过
      const matched = findCueIndexAtTime(data.cues, ms);
      if (matched !== -1) {
        const cue = data.cues[matched];
        if (cue.url) {
          const offset = cue.startMs !== undefined ? Math.max(0, ms - cue.startMs) : 0;
          clipIndexRef.current = matched;
          setActiveCueIndex(matched);
          audioPlayer.play(cue.url, { startMs: offset });
        }
      }
    },
    [audioPlayer],
  );

  const replayScene = useCallback(() => {
    const data = sceneAudioRef.current;
    if (data) {
      seekToCue(0, true);
      return;
    }
    audioPlayer.replay();
  }, [audioPlayer, seekToCue]);

  const wrappedAudioPlayer = useMemo<UseAudioPlayerReturn>(
    () => ({
      ...audioPlayer,
      replay: replayScene,
      toggle: () => {
        const data = sceneAudioRef.current;
        if (!audioPlayer.isPlaying && !audioPlayer.isPaused && !audioPlayer.currentUrl && data) {
          const index = activeCueIndex >= 0 ? activeCueIndex : 0;
          seekToCue(index, true);
          return;
        }
        audioPlayer.toggle();
      },
    }),
    [audioPlayer, replayScene, activeCueIndex, seekToCue],
  );

  const cues = sceneAudio?.cues ?? [];
  const activeCue = activeCueIndex >= 0 && activeCueIndex < cues.length ? cues[activeCueIndex] : null;

  // 章节级当前时间与总时长：单文件模式直接用 audioPlayer，多 clip 模式累加当前句 startMs
  const computedCurrentTimeMs = useMemo(() => {
    if (!sceneAudio || sceneAudio.url) return audioPlayer.currentTimeMs;
    if (activeCue?.startMs !== undefined) {
      return activeCue.startMs + audioPlayer.currentTimeMs;
    }
    return audioPlayer.currentTimeMs;
  }, [sceneAudio, activeCue, audioPlayer.currentTimeMs]);

  const computedDurationMs = useMemo(() => {
    if (sceneAudio?.durationMs && sceneAudio.durationMs > 0) {
      return sceneAudio.durationMs;
    }
    return audioPlayer.durationMs;
  }, [sceneAudio, audioPlayer.durationMs]);

  return {
    audioPlayer: wrappedAudioPlayer,
    hasAudioThisScene,
    isLoading,
    sceneAudio,
    cues,
    activeCue,
    activeCueIndex,
    currentTimeMs: computedCurrentTimeMs,
    durationMs: computedDurationMs,
    seekToCue,
    seekToMs,
    playbackRate: audioPlayer.playbackRate,
    setPlaybackRate: audioPlayer.setPlaybackRate,
  };
}
