"use client";
import { FullScreenIcon } from "@/assets/icons/full-screen-icon";
import { PauseIcon } from "@/assets/icons/pause-icon";
import { PlayBtn } from "@/assets/icons/play-btn";
import { PlaySmallIcon } from "@/assets/icons/play-small-icon";
import { VolumeIcon } from "@/assets/icons/volume-icon";
import { VolumeMuteIcon } from "@/assets/icons/volume-mute-icon";
import { fileUrl } from "@/constants/data";
import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  initialMuted?: boolean;
  className?: string;
};

export const VideoPlayer: React.FC<Props> = (props) => {
  const { src, poster, autoPlay, loop, initialMuted, className } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<any>(null);
  const hideTimerRef = useRef<number | null>(null);
  const wasPlayingOnScrubRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isProgressHover, setIsProgressHover] = useState(false);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolume] = useState(1);

  const progressPct = useMemo(
    () => (duration > 0 ? (currentTime / duration) * 100 : 0),
    [currentTime, duration]
  );
  const bufferedPct = useMemo(
    () => (duration > 0 ? (bufferedEnd / duration) * 100 : 0),
    [bufferedEnd, duration]
  );

  const showProgressBar = isPlaying;

  // Keep video properties in sync
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.loop = loop;
  }, [loop]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onLoaded = () => {
      setDuration(v.duration || 0);
      setIsBuffering(false);
      // if autoplay requested, attempt play
      if (autoPlay) {
        v.play().catch(() => {
          // Autoplay might be blocked; keep controls visible
          setIsControlsVisible(true);
        });
      }
    };
    const onTimeUpdate = () => setCurrentTime(v.currentTime);
    const onProgress = () => {
      try {
        const ranges = v.buffered;
        if (ranges.length) {
          const end = ranges.end(ranges.length - 1);
          setBufferedEnd(end);
        }
      } catch {
        // ignore
      }
    };
    const onPlay = () => {
      setIsPlaying(true);
      setIsBuffering(false);
      showControlsTemporarily();
    };
    const onPause = () => {
      setIsPlaying(false);
      setIsBuffering(false);
      // Keep controls visible when paused
      setIsControlsVisible(true);
      clearHideTimer();
    };
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => setIsBuffering(false);
    const onVolumeChange = () => {
      setVolume(v.volume);
      setIsMuted(v.muted);
    };

    v.addEventListener("loadedmetadata", onLoaded);
    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("progress", onProgress);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("waiting", onWaiting);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("volumechange", onVolumeChange);

    // initialize buffered if metadata is already loaded
    if (v.readyState >= 1) {
      onLoaded();
      onProgress();
    }

    return () => {
      v.removeEventListener("loadedmetadata", onLoaded);
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("progress", onProgress);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("waiting", onWaiting);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("volumechange", onVolumeChange);
    };
  }, [autoPlay]);

  // Fullscreen state sync
  useEffect(() => {
    const onFsChange = () => {
      const isFs =
        document.fullscreenElement === containerRef.current ||
        document.fullscreenElement === videoRef.current;
      setIsFullscreen(!!isFs);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Global pointer handlers for scrubbing
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!isScrubbing) return;
      const bar = document.getElementById("vp-progress-bar");
      const v = videoRef.current;
      if (!bar || !v) return;
      const rect = bar.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
      const pct = x / rect.width;
      const t = pct * (v.duration || 0);
      setCurrentTime(t);
    };

    const onPointerUp = () => {
      if (!isScrubbing) return;
      const v = videoRef.current;
      if (v) {
        v.currentTime = currentTime;
        if (wasPlayingOnScrubRef.current) {
          v.play().catch(() => {});
        }
      }
      setIsScrubbing(false);
      showControlsTemporarily();
    };

    if (isScrubbing) {
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    }
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isScrubbing, currentTime]);

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const showControlsTemporarily = () => {
    setIsControlsVisible(true);
    clearHideTimer();
    // Auto-hide only while playing
    if (isPlaying) {
      hideTimerRef.current = window.setTimeout(() => {
        setIsControlsVisible(false);
        hideTimerRef.current = null;
      }, 2200);
    }
  };

  const formatTime = (t: number) => {
    if (!isFinite(t)) return "0:00";
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = Math.floor(t % 60);
    const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
    const ss = String(s).padStart(2, "0");
    return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
  };

  const changeVolume = (val: number) => {
    const v = videoRef.current;
    if (!v) return;
    const clamped = Math.min(1, Math.max(0, val));
    v.volume = clamped;
    v.muted = clamped === 0;
    setVolume(clamped);
    setIsMuted(clamped === 0);
    showControlsTemporarily();
  };

  const seekBy = (delta: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(
      Math.max(0, v.currentTime + delta),
      v.duration || 0
    );
    showControlsTemporarily();
  };

  const handleProgressPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPlaying) return;
    const v = videoRef.current;
    const bar = e.currentTarget;
    if (!v) return;
    const rect = bar.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    const pct = x / rect.width;
    const t = pct * (v.duration || 0);
    wasPlayingOnScrubRef.current = !v.paused;
    v.pause();
    setIsScrubbing(true);
    setCurrentTime(t);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPlaying) return;
    // For simple clicks (without drag)
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    const pct = x / rect.width;
    const t = pct * (v.duration || 0);
    v.currentTime = t;
    showControlsTemporarily();
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current || videoRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const onContainerPointerLeave = () => {
    setIsHovering(false);
    setIsProgressHover(false);
    if (isPlaying) {
      clearHideTimer();
      hideTimerRef.current = window.setTimeout(() => {
        setIsControlsVisible(false);
        hideTimerRef.current = null;
      }, 800);
    }
  };

  const onContainerPointerMove = () => {
    setIsHovering(true);
    showControlsTemporarily();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Basic YouTube-like shortcuts
    switch (e.key.toLowerCase()) {
      case " ":
      case "k":
        e.preventDefault();
        togglePlay();
        break;
      case "m":
        toggleMute();
        break;
      case "f":
        toggleFullscreen();
        break;
      case "arrowright":
        e.preventDefault();
        seekBy(5);
        break;
      case "arrowleft":
        e.preventDefault();
        seekBy(-5);
        break;
      case "l":
        seekBy(10);
        break;
      case "j":
        seekBy(-10);
        break;
      case "arrowup":
        e.preventDefault();
        changeVolume(volume + 0.05);
        break;
      case "arrowdown":
        e.preventDefault();
        changeVolume(volume - 0.05);
        break;
      case "home":
        e.preventDefault();
        if (videoRef.current) videoRef.current.currentTime = 0;
        break;
      case "end":
        e.preventDefault();
        if (videoRef.current) videoRef.current.currentTime = duration;
        break;
    }
    showControlsTemporarily();
  };

  return (
    <div
      ref={containerRef}
      className={[
        "relative w-full h-full aspect-video rounded-[28px] bg-black overflow-hidden select-none",
        "touch-manipulation",
        className,
      ].join(" ")}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerMove={onContainerPointerMove}
      onPointerLeave={onContainerPointerLeave}
      onDoubleClick={toggleFullscreen}
      aria-label="Custom video player"
      role="region"
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={fileUrl + src}
        poster={poster}
        className="absolute inset-0 w-full h-full object-cover"
        playsInline
        preload="metadata"
        muted={initialMuted}
        onClick={() => {
          togglePlay();
          showControlsTemporarily();
        }}
      />

      {/* Big center play button */}
      {!isPlaying && (
        <button
          aria-label="Play"
          onClick={() => {
            togglePlay();
            setIsControlsVisible(true);
          }}
          className="absolute inset-0 m-auto h-16 w-16 md:h-20 md:w-20 rounded-full bg-white/90 hover:bg-white transition-colors duration-200 shadow-lg grid place-items-center"
          style={{
            width: "clamp(56px, 8vw, 80px)",
            height: "clamp(56px, 8vw, 80px)",
          }}
        >
          <PlayBtn />
        </button>
      )}

      {/* Loading spinner */}
      {isBuffering && (
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="h-10 w-10 border-2 border-white/40 border-t-white rounded-full animate-spin"
            aria-label="Buffering"
          />
        </div>
      )}

      {/* Controls */}
      <div
        className={[
          "absolute left-0 right-0 bottom-0",
          "bg-gradient-to-t from-black/70 to-black/0",
          "px-3 md:px-4 pb-3 pt-10",
          "transition-opacity duration-300 ease-in-out",
          isPlaying && (isControlsVisible || isHovering)
            ? "opacity-100"
            : "opacity-0 pointer-events-none",
        ].join(" ")}
        onPointerMove={onContainerPointerMove}
      >
        {/* Progress bar */}
        <div
          id="vp-progress-bar"
          className={`relative h-3 flex items-center cursor-pointer group ${
            showProgressBar ? "opacity-100" : "opacity-0"
          }`}
          onClick={handleProgressClick}
          onPointerDown={handleProgressPointerDown}
          onMouseEnter={() => setIsProgressHover(true)}
          onMouseLeave={() => setIsProgressHover(false)}
          aria-label="Seek bar"
        >
          <div
            className={[
              "w-full h-1 rounded-full bg-white/25 overflow-hidden",
            ].join(" ")}
          >
            {/* Buffered */}
            <div
              className={[
                "h-1 bg-white/40",
                showProgressBar ? "" : "hidden",
              ].join(" ")}
              style={{ width: `${bufferedPct}%` }}
            />
            {/* Progress */}
            <div
              className={[
                "h-1 bg-purple-500",
                showProgressBar ? "" : "hidden",
              ].join(" ")}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {/* Thumb */}
          <div
            className={[
              "absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-purple-500 shadow-md transition-transform duration-150",
              showProgressBar ? "" : "hidden",
            ].join(" ")}
            style={{ left: `calc(${progressPct}% - 6px)` }}
          />
          {/* Time tooltip on hover/scrub */}
          <TimeTooltip
            active={showProgressBar && (isScrubbing || isProgressHover)}
            duration={duration}
          />
        </div>

        {/* Bottom row */}
        <div className="mt-2 flex items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-2">
            {/* Play/Pause */}
            <button
              aria-label={isPlaying ? "Pause" : "Play"}
              onClick={togglePlay}
              className="p-2 rounded hover:bg-white/10 transition-colors"
            >
              {isPlaying ? <PauseIcon /> : <PlaySmallIcon />}
            </button>

            {/* Mute */}
            <button
              aria-label={isMuted ? "Unmute" : "Mute"}
              onClick={toggleMute}
              className="p-2 rounded hover:bg-white/10 transition-colors"
            >
              {isMuted ? <VolumeMuteIcon /> : <VolumeIcon />}
            </button>

            {/* Volume slider */}
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(parseFloat(e.target.value))}
              className="w-24 md:w-32 accent-purple-500"
            />

            {/* Time */}
            <span className="ml-1 tabular-nums text-xs md:text-sm text-white/90">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {/* Seek -10 / +10 (J/L style buttons for touch users) */}
            <button
              aria-label="Seek backward 10 seconds"
              onClick={() => seekBy(-10)}
              className="hidden sm:inline-block px-2 py-1 rounded text-xs bg-white/10 hover:bg-white/15"
            >
              -10s
            </button>
            <button
              aria-label="Seek forward 10 seconds"
              onClick={() => seekBy(10)}
              className="hidden sm:inline-block px-2 py-1 rounded text-xs bg-white/10 hover:bg-white/15"
            >
              +10s
            </button>

            {/* Fullscreen */}
            <button
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              onClick={toggleFullscreen}
              className="p-2 rounded hover:bg-white/10 transition-colors"
              title="Double‑click video or press F"
            >
              <FullScreenIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function TimeTooltip({
  active,
  duration,
}: {
  active: boolean;
  duration: number;
}) {
  // The tooltip follows the mouse; read position from the progress bar bounding rect
  const [x, setX] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const bar = document.getElementById("vp-progress-bar");
    if (!bar) return;

    const handleMove = (e: MouseEvent) => {
      const rect = bar.getBoundingClientRect();
      const pos = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
      setX(pos);
      const pct = rect.width ? pos / rect.width : 0;
      setTime(pct * duration);
    };
    bar.addEventListener("mousemove", handleMove);
    return () => bar.removeEventListener("mousemove", handleMove);
  }, [duration]);

  const format = (t: number) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div
      className={[
        "absolute -top-7 px-2 py-1 rounded bg-black/80 text-white text-[11px] leading-none pointer-events-none",
        "transition-opacity duration-150",
        active ? "opacity-100" : "opacity-0",
      ].join(" ")}
      style={{ left: x, transform: "translateX(-50%)" }}
      aria-hidden={!active}
    >
      {format(time)}
    </div>
  );
}
