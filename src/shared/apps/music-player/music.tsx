import { useAudioContext } from '@/providers/AudioProvider';
import { IcoMoonIcon } from '@/shared/components/icons/IcoMoonIcon';
import * as React from 'react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

// ─── Theme tokens ─────────────────────────────────────────────────────────
const COMPACT_BREAKPOINT = 360;
const COLOR_ICON_DEFAULT = '#393939';
const COLOR_ICON_ACTIVE = '#3b82f6';
const COLOR_PLAY_BG = 'rgba(255,255,255,0.75)';
const COLOR_PLAY_BG_HOVER = 'white';

// Base style shared by prev/next/volume "ghost" buttons.
const ghostBtnStyle: CSSProperties = {
  fontSize: 22,
  color: COLOR_ICON_DEFAULT,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  transition: 'transform 0.2s, color 0.2s',
};

// Mouse handlers that swap color + scale on hover. Spread onto buttons.
const ghostBtnHover = {
  onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = COLOR_ICON_ACTIVE;
    e.currentTarget.style.transform = 'scale(1.1)';
  },
  onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = COLOR_ICON_DEFAULT;
    e.currentTarget.style.transform = 'scale(1)';
  },
};

const playBtnHover = {
  onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.background = COLOR_PLAY_BG_HOVER;
    e.currentTarget.style.color = COLOR_ICON_ACTIVE;
    e.currentTarget.style.transform = 'scale(1.1)';
  },
  onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.background = COLOR_PLAY_BG;
    e.currentTarget.style.color = COLOR_ICON_DEFAULT;
    e.currentTarget.style.transform = 'scale(1)';
  },
};

export function Music() {
  const { t } = useTranslation('apps');
  const { audioState, controls, currentTrack } = useAudioContext();
  const containerRef = useRef<HTMLDivElement | null>(null);
  // Default to the music window's configured width so the first paint matches the actual container,
  // then the ResizeObserver below corrects it once the element mounts or resizes.
  const [containerWidth, setContainerWidth] = useState<number>(380);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    setContainerWidth(node.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isCompact = containerWidth < COMPACT_BREAKPOINT;
  const CONTROLS_HEIGHT = isCompact ? 132 : 148;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * audioState.duration;
    controls.seek(newTime);
  };

  const progressPercent = audioState.duration > 0 ? (audioState.currentTime / audioState.duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="flex flex-col w-full h-full font-sans text-gray-800 overflow-hidden"
      style={{ background: '#C3C3CC' }}
    >
      {/* ── Album Art ─────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden animate-expand blur-card"
        style={{
          flex: '1 1 auto',
          minHeight: `calc(100% - ${CONTROLS_HEIGHT}px)`,
          maxHeight: `calc(100% - ${CONTROLS_HEIGHT}px)`,
        }}
      >
        {/* Blurred background — always fills the box */}
        <img
          src={currentTrack.image}
          alt=""
          aria-hidden="true"
          draggable="false"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.1)',
            filter: 'blur(20px)',
            opacity: 0.7,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        />

        {/* Main artwork — contained + centered over blur */}
        <img
          src={currentTrack.image}
          alt={currentTrack.title}
          draggable="false"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            maxWidth: isCompact ? '85%' : '92%',
            maxHeight: isCompact ? '85%' : '92%',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            zIndex: 10,
            userSelect: 'none',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.45))',
            borderRadius: 8,
          }}
        />
      </div>

      {/* ── Controls Panel ────────────────────────────────────────── */}
      <div
        className="flex flex-col shrink-0 w-full"
        style={{
          height: `${CONTROLS_HEIGHT}px`,
          minHeight: `${CONTROLS_HEIGHT}px`,
          maxHeight: `${CONTROLS_HEIGHT}px`,
          background: 'rgba(195, 195, 204, 0.95)',
          backdropFilter: 'blur(12px)',
          padding: isCompact ? '10px 12px 12px' : '12px 20px 14px',
          justifyContent: 'space-between',
        }}
      >
        {/* Title + Artist */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minWidth: 0 }}>
          <h2
            style={{
              fontSize: isCompact ? 13 : 15,
              fontWeight: 600,
              color: '#393939',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: '1 1 auto',
              minWidth: 0,
            }}
          >
            {currentTrack.title}
          </h2>
          <p
            style={{
              fontSize: isCompact ? 11 : 13,
              fontWeight: 500,
              color: 'rgba(57,57,57,0.75)',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: '0 1 auto',
              minWidth: 0,
              maxWidth: '45%',
            }}
          >
            {currentTrack.artist}
          </p>
        </div>

        {/* Live badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              display: 'inline-block',
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#ef4444',
              animation: 'pulse 1.5s infinite',
            }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#393939',
              textTransform: 'uppercase',
            }}
          >
            {t('ui.music.live')}
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isCompact ? 6 : 8 }}>
          <span
            style={{
              fontSize: isCompact ? 10 : 11,
              fontWeight: 600,
              color: '#393939',
              minWidth: isCompact ? 28 : 32,
              textAlign: 'right',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {formatTime(audioState.currentTime)}
          </span>

          <div
            style={{
              position: 'relative',
              flex: 1,
              height: 6,
              background: 'rgba(255,255,255,0.5)',
              borderRadius: 99,
              cursor: 'pointer',
            }}
            onClick={handleSeek}
          >
            <div
              style={{
                position: 'absolute',
                inset: '0 auto 0 0',
                width: `${progressPercent}%`,
                background: 'linear-gradient(to right, #60a5fa, #2563eb)',
                borderRadius: 99,
                transition: 'width 100ms linear',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: `${progressPercent}%`,
                transform: 'translate(-50%, -50%)',
                width: 12,
                height: 12,
                background: 'white',
                border: '2px solid #3b82f6',
                borderRadius: '50%',
                boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                pointerEvents: 'none',
              }}
            />
          </div>

          <span
            style={{
              fontSize: isCompact ? 10 : 11,
              fontWeight: 600,
              color: '#393939',
              minWidth: isCompact ? 28 : 32,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {formatTime(audioState.duration)}
          </span>
        </div>

        {/* ── Playback Controls ─────────────────────────────────── */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isCompact ? 18 : 24,
            paddingLeft: !isCompact ? 28 : 0,
            paddingRight: isCompact ? 28 : 0,
          }}
        >
          {/* Volume – left (desktop only) */}
          {!isCompact && (
            <button
              onClick={controls.toggleMute}
              aria-label={audioState.isMuted ? t('ui.music.unmute') : t('ui.music.mute')}
              style={{ ...ghostBtnStyle, position: 'absolute', left: 0, fontSize: 20 }}
              {...ghostBtnHover}
            >
              <IcoMoonIcon name={audioState.isMuted ? 'volume-2' : 'sound'} />
            </button>
          )}

          {/* Previous */}
          <button onClick={controls.prevTrack} aria-label={t('ui.music.previous')} style={ghostBtnStyle} {...ghostBtnHover}>
            <IcoMoonIcon name="backwardfill" />
          </button>

          {/* Play / Pause */}
          <button
            onClick={controls.toggle}
            aria-label={audioState.isPlaying ? t('ui.music.pause') : t('ui.music.play')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isCompact ? 40 : 44,
              height: isCompact ? 40 : 44,
              borderRadius: '50%',
              background: COLOR_PLAY_BG,
              border: 'none',
              cursor: 'pointer',
              fontSize: isCompact ? 20 : 22,
              color: COLOR_ICON_DEFAULT,
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s, background 0.2s, color 0.2s',
              flexShrink: 0,
            }}
            {...playBtnHover}
          >
            <IcoMoonIcon name={audioState.isPlaying ? 'pause' : 'play-button'} />
          </button>

          {/* Next */}
          <button onClick={controls.nextTrack} aria-label={t('ui.music.next')} style={ghostBtnStyle} {...ghostBtnHover}>
            <IcoMoonIcon name="next" />
          </button>

          {/* Volume – right (mobile only) */}
          {isCompact && (
            <button
              onClick={controls.toggleMute}
              aria-label={audioState.isMuted ? t('ui.music.unmute') : t('ui.music.mute')}
              style={{ ...ghostBtnStyle, position: 'absolute', right: 0, fontSize: 20 }}
              {...ghostBtnHover}
            >
              <IcoMoonIcon name={audioState.isMuted ? 'volume-2' : 'sound'} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
