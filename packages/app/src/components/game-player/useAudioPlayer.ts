'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export interface PlayAudioOptions {
  startMs?: number;
}

export interface UseAudioPlayerOptions {
  onEnded?: () => void;
  onTimeUpdate?: (timeMs: number) => void;
}

export interface UseAudioPlayerReturn {
  isPlaying: boolean;
  isPaused: boolean;
  currentUrl: string | null;
  currentTimeMs: number;
  durationMs: number;
  playbackRate: number;
  play: (url: string, options?: PlayAudioOptions) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  replay: () => void;
  toggle: () => void;
  seek: (ms: number) => void;
  setPlaybackRate: (rate: number) => void;
}

/**
 * 音频播放器 Hook
 * 管理音频的播放、暂停、停止、重播、进度跳转与倍速控制。
 * 兼容旧签名 `useAudioPlayer(onEnded)` 与对象参数 `useAudioPlayer({ onEnded, onTimeUpdate })`。
 */
export function useAudioPlayer(onEndedOrOptions?: (() => void) | UseAudioPlayerOptions): UseAudioPlayerReturn {
  const onEndedRef = useRef<(() => void) | undefined>(undefined);
  const onTimeUpdateRef = useRef<((timeMs: number) => void) | undefined>(undefined);

  if (typeof onEndedOrOptions === 'function') {
    onEndedRef.current = onEndedOrOptions;
    onTimeUpdateRef.current = undefined;
  } else {
    onEndedRef.current = onEndedOrOptions?.onEnded;
    onTimeUpdateRef.current = onEndedOrOptions?.onTimeUpdate;
  }

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackRateRef = useRef(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [currentTimeMs, setCurrentTimeMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [playbackRate, setPlaybackRateState] = useState(1);

  const cleanup = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentTimeMs(0);
    setDurationMs(0);
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const setPlaybackRate = useCallback((rate: number) => {
    const clamped = Math.max(0.5, Math.min(3, rate));
    playbackRateRef.current = clamped;
    setPlaybackRateState(clamped);
    if (audioRef.current) {
      try {
        audioRef.current.playbackRate = clamped;
      } catch {
        // jsdom 部分环境未完整实现 playbackRate setter
      }
    }
  }, []);

  const play = useCallback((url: string, options?: PlayAudioOptions) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    setCurrentUrl(url);
    setCurrentTimeMs(options?.startMs ?? 0);
    setDurationMs(0);

    try {
      audio.playbackRate = playbackRateRef.current;
    } catch {
      // 忽略不支持 playbackRate 的测试替身
    }

    if (options?.startMs && options.startMs > 0) {
      audio.currentTime = options.startMs / 1000;
    }

    audio.onloadedmetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDurationMs(audio.duration * 1000);
      }
    };

    audio.ontimeupdate = () => {
      const timeMs = Math.max(0, audio.currentTime * 1000);
      setCurrentTimeMs(timeMs);
      onTimeUpdateRef.current?.(timeMs);
    };

    audio.onplay = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    audio.onpause = () => {
      if (audio.currentTime < audio.duration) {
        setIsPaused(true);
      }
      setIsPlaying(false);
    };

    audio.onended = () => {
      setIsPlaying(false);
      setIsPaused(false);
      onEndedRef.current?.();
    };

    audio.onerror = () => {
      console.error('Audio playback error');
      setIsPlaying(false);
      setIsPaused(false);
    };

    audio.play().catch((e) => {
      console.error('Failed to play audio:', e);
    });
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  }, []);

  const resume = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch((e) => {
        console.error('Failed to resume audio:', e);
      });
    }
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentTimeMs(0);
    }
  }, []);

  const replay = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTimeMs(0);
      audioRef.current.play().catch((e) => {
        console.error('Failed to replay audio:', e);
      });
    }
  }, []);

  const seek = useCallback((ms: number) => {
    const safeMs = Math.max(0, ms);
    setCurrentTimeMs(safeMs);
    if (audioRef.current) {
      audioRef.current.currentTime = safeMs / 1000;
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else if (isPaused) {
      resume();
    } else if (currentUrl) {
      play(currentUrl);
    }
  }, [isPlaying, isPaused, currentUrl, pause, resume, play]);

  return {
    isPlaying,
    isPaused,
    currentUrl,
    currentTimeMs,
    durationMs,
    playbackRate,
    play,
    pause,
    resume,
    stop,
    replay,
    toggle,
    seek,
    setPlaybackRate,
  };
}
