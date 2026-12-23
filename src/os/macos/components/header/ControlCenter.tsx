import { useAudioContext } from '@/providers/AudioProvider';
import { useStore } from '@/stores';
import type { ThemeMode } from '@/stores/slices/system';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ControlCenter: React.FC<ControlCenterProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation('apps');
  const { audioState, controls, currentTrack } = useAudioContext();
  const theme = useStore(s => s.theme);
  const setTheme = useStore(s => s.setTheme);
  const isDark = useStore(s => s.dark);
  const toggleDark = useStore(s => s.toggleDark);
  const [brightness, setBrightness] = useState(100);

  const themeOptions: Array<{ value: ThemeMode; label: string; icon: React.ReactNode }> = [
    {
      value: 'light',
      label: t('ui.controlCenter.themeLight', { defaultValue: 'Light' }),
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ),
    },
    {
      value: 'dark',
      label: t('ui.controlCenter.themeDark', { defaultValue: 'Dark' }),
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ),
    },
    {
      value: 'system',
      label: t('ui.controlCenter.themeSystem', { defaultValue: 'Auto' }),
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M8 22h8M12 18v4" />
        </svg>
      ),
    },
  ];
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const controlCenterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.filter = `brightness(${brightness}%)`;
  }, []);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setIsAnimatingIn(true));
    } else {
      setIsAnimatingIn(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (controlCenterRef.current && !controlCenterRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    controls.seek(percent * audioState.duration);
  };

  const progressPercent = audioState.duration > 0 ? (audioState.currentTime / audioState.duration) * 100 : 0;

  const palette = isDark
    ? {
        innerBg: 'rgba(28,30,38,0.88)',
        innerBorder: 'rgba(255,255,255,0.08)',
        innerShadow: '0 20px 60px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.05) inset',
        tileBg: 'rgba(255,255,255,0.06)',
        tileBorder: 'rgba(255,255,255,0.08)',
        tileShadow: '0 1px 2px rgba(0,0,0,0.3), 0 4px 16px rgba(0,0,0,0.35)',
        tileHoverShadow: '0 2px 4px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.45)',
        sliderTrack: 'rgba(255,255,255,0.14)',
        sliderThumb: '#f5f5f7',
        iconBtnColor: '#cbd5e1',
        iconBtnHoverBg: 'rgba(255,255,255,0.08)',
        progressTrack: 'rgba(255,255,255,0.14)',
        progressFill: 'linear-gradient(90deg, #f5f5f7, #a5b4fc)',
        progressThumb: '#f5f5f7',
        label: '#a1a1aa',
        title: '#f3f4f6',
        secondary: '#cbd5e1',
        muted: '#94a3b8',
        closeBg: 'rgba(255,255,255,0.08)',
        closeColor: '#cbd5e1',
        nowPlayingBg: 'rgba(255,255,255,0.04)',
        themeSegBg: 'rgba(255,255,255,0.05)',
        themeActiveBg: 'rgba(255,255,255,0.12)',
        themeActiveColor: '#f3f4f6',
        themeInactiveColor: '#94a3b8',
      }
    : {
        innerBg: 'rgba(245,245,250,0.88)',
        innerBorder: 'rgba(255,255,255,0.7)',
        innerShadow: '0 20px 60px rgba(0,0,0,0.14), 0 1px 0 rgba(255,255,255,0.8) inset',
        tileBg: 'rgba(255,255,255,0.72)',
        tileBorder: 'rgba(255,255,255,0.9)',
        tileShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06)',
        tileHoverShadow: '0 2px 4px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.09)',
        sliderTrack: 'rgba(0,0,0,0.1)',
        sliderThumb: '#ffffff',
        iconBtnColor: '#555',
        iconBtnHoverBg: 'rgba(0,0,0,0.07)',
        progressTrack: 'rgba(0,0,0,0.1)',
        progressFill: 'linear-gradient(90deg, #1a1a2e, #434190)',
        progressThumb: '#ffffff',
        label: '#999',
        title: '#1a1a2e',
        secondary: '#555',
        muted: '#888',
        closeBg: 'rgba(0,0,0,0.06)',
        closeColor: '#888',
        nowPlayingBg: 'rgba(255,255,255,0.8)',
        themeSegBg: 'rgba(0,0,0,0.06)',
        themeActiveBg: '#ffffff',
        themeActiveColor: '#1a1a2e',
        themeInactiveColor: '#666',
      };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        .cc-panel {
          font-family: 'DM Sans', sans-serif;
          transform-origin: top right;
          transition: opacity 220ms cubic-bezier(0.16, 1, 0.3, 1),
                      transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          transform: translateY(-8px) scale(0.97);
        }
        .cc-panel.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .cc-tile {
          background: ${palette.tileBg};
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid ${palette.tileBorder};
          border-radius: 18px;
          box-shadow: ${palette.tileShadow};
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .cc-tile:hover {
          box-shadow: ${palette.tileHoverShadow};
        }

        .cc-slider-track {
          position: relative;
          height: 5px;
          background: ${palette.sliderTrack};
          border-radius: 99px;
          overflow: visible;
        }
        .cc-slider-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 0.1s linear;
          position: relative;
        }
        .cc-slider-thumb {
          position: absolute;
          right: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 13px;
          height: 13px;
          background: ${palette.sliderThumb};
          border-radius: 50%;
          box-shadow: 0 1px 4px rgba(0,0,0,0.25);
          pointer-events: none;
        }
        .cc-slider-input {
          position: absolute;
          inset: -8px 0;
          width: 100%;
          opacity: 0;
          cursor: pointer;
          height: calc(100% + 16px);
          margin: 0;
        }

        .cc-play-btn {
          background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%);
          border-radius: 50%;
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(26,26,46,0.35), inset 0 1px 0 rgba(255,255,255,0.1);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
        }
        .cc-play-btn:hover {
          transform: scale(1.07);
          box-shadow: 0 6px 18px rgba(26,26,46,0.45), inset 0 1px 0 rgba(255,255,255,0.1);
        }
        .cc-play-btn:active { transform: scale(0.96); }

        .cc-icon-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          background: transparent;
          transition: background 0.15s ease, transform 0.15s ease;
          color: ${palette.iconBtnColor};
          flex-shrink: 0;
        }
        .cc-icon-btn:hover { background: ${palette.iconBtnHoverBg}; transform: scale(1.1); }
        .cc-icon-btn:active { transform: scale(0.93); }

        .cc-album {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0,0,0,0.18);
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .cc-progress-bar {
          position: relative;
          height: 4px;
          background: ${palette.progressTrack};
          border-radius: 99px;
          cursor: pointer;
          margin-top: 10px;
        }
        .cc-progress-fill {
          height: 100%;
          background: ${palette.progressFill};
          border-radius: 99px;
          transition: width 0.1s linear;
          position: relative;
        }
        .cc-progress-thumb {
          position: absolute;
          right: -5px;
          top: 50%;
          transform: translateY(-50%);
          width: 11px;
          height: 11px;
          background: ${palette.progressThumb};
          border-radius: 50%;
          box-shadow: 0 1px 3px rgba(0,0,0,0.3);
          pointer-events: none;
        }

        .cc-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: ${palette.label};
        }
        .cc-mono { font-family: 'DM Mono', monospace; }

        /* ── Mobile: slide up from bottom ── */
        @media (max-width: 640px) {
          .cc-wrapper {
            padding: 0 !important;
            align-items: flex-end !important;
            justify-content: center !important;
          }
          .cc-panel {
            width: 100% !important;
            transform-origin: bottom center;
            transform: translateY(16px) scale(0.98);
          }
          .cc-panel.visible {
            transform: translateY(0) scale(1);
          }
          .cc-inner {
            border-radius: 24px 24px 0 0 !important;
            max-height: 90dvh !important;
            padding-bottom: env(safe-area-inset-bottom, 12px) !important;
          }
        }
      `}</style>

      {/* Wrapper — safe-area aware padding, proper alignment */}
      <div
        className="cc-wrapper fixed inset-0 z-50 flex items-start justify-end"
        style={{
          paddingTop: 'max(env(safe-area-inset-top, 0px), 40px)',
          paddingRight: 'max(env(safe-area-inset-right, 0px), 16px)',
        }}
      >
        {/* Panel — bounded width so it never clips on narrow screens */}
        <div
          ref={controlCenterRef}
          className={`cc-panel ${isAnimatingIn ? 'visible' : ''}`}
          style={{ width: 'min(340px, calc(100vw - 16px))' }}
        >
          <div
            className="cc-inner"
            style={{
              background: palette.innerBg,
              backdropFilter: 'blur(32px) saturate(200%)',
              WebkitBackdropFilter: 'blur(32px) saturate(200%)',
              borderRadius: '22px',
              border: `1px solid ${palette.innerBorder}`,
              boxShadow: palette.innerShadow,
              /* Allow inner content to scroll if viewport is very short */
              maxHeight: 'calc(100dvh - 60px)',
              overflowY: 'auto',
              overflowX: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{ padding: '18px 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: palette.title, letterSpacing: '-0.02em' }}>
                {t('ui.controlCenter.title')}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={toggleDark}
                  aria-pressed={isDark}
                  aria-label={isDark
                    ? t('ui.controlCenter.switchToLight', { defaultValue: 'Switch to light mode' })
                    : t('ui.controlCenter.switchToDark', { defaultValue: 'Switch to dark mode' })}
                  title={isDark
                    ? t('ui.controlCenter.switchToLight', { defaultValue: 'Switch to light mode' })
                    : t('ui.controlCenter.switchToDark', { defaultValue: 'Switch to dark mode' })}
                  className="cc-icon-btn"
                  style={{
                    width: '28px',
                    height: '28px',
                    background: isDark ? 'rgba(26,26,46,0.92)' : 'rgba(255,210,90,0.18)',
                    borderRadius: '50%',
                    color: isDark ? '#ffd25a' : '#b8860b',
                    boxShadow: isDark ? 'inset 0 0 0 1px rgba(255,255,255,0.08)' : 'inset 0 0 0 1px rgba(184,134,11,0.25)',
                  }}
                >
                  {isDark ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="cc-icon-btn"
                  style={{ width: '28px', height: '28px', background: palette.closeBg, borderRadius: '50%', color: palette.closeColor }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '0 14px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Brightness + Volume row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {/* Brightness */}
                <div className="cc-tile" style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span className="cc-label">{t('ui.controlCenter.display')}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={palette.muted} strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="5" />
                      <line x1="12" y1="1" x2="12" y2="3" />
                      <line x1="12" y1="21" x2="12" y2="23" />
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                      <line x1="1" y1="12" x2="3" y2="12" />
                      <line x1="21" y1="12" x2="23" y2="12" />
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                  </div>
                  <div className="cc-slider-track">
                    <div
                      className="cc-slider-fill"
                      style={{ width: `${brightness}%`, background: 'linear-gradient(90deg, #b0b0c0, #4a4a6a)' }}
                    >
                      <div className="cc-slider-thumb" />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={brightness}
                      onChange={e => {
                        const v = Number(e.target.value);
                        setBrightness(v);
                        document.documentElement.style.filter = `brightness(${v}%)`;
                      }}
                      className="cc-slider-input"
                    />
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: palette.muted, fontFamily: 'DM Mono, monospace' }}>{brightness}%</div>
                </div>

                {/* Volume */}
                <div className="cc-tile" style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span className="cc-label">Volume</span>
                    <button
                      onClick={controls.toggleMute}
                      className="cc-icon-btn"
                      style={{ width: '22px', height: '22px', color: audioState.isMuted ? '#e74c3c' : palette.muted }}
                    >
                      {audioState.isMuted ? (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <line x1="23" y1="9" x2="17" y2="15" />
                          <line x1="17" y1="9" x2="23" y2="15" />
                        </svg>
                      ) : (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M11 5L6 9H2v6h4l5 4V5z" />
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <div className="cc-slider-track">
                    <div
                      className="cc-slider-fill"
                      style={{ width: `${audioState.volume}%`, background: 'linear-gradient(90deg, #6eb8ff, #3b82f6)' }}
                    >
                      <div className="cc-slider-thumb" />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={audioState.volume}
                      onChange={e => controls.setVolume(Number(e.target.value))}
                      className="cc-slider-input"
                    />
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '12px', color: palette.muted, fontFamily: 'DM Mono, monospace' }}>
                    {audioState.volume}%
                  </div>
                </div>
              </div>

              {/* Appearance / Theme */}
              <div className="cc-tile" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span className="cc-label">{t('ui.controlCenter.appearance', { defaultValue: 'Appearance' })}</span>
                  <span style={{ fontSize: '11px', color: palette.muted, fontFamily: 'DM Mono, monospace', textTransform: 'capitalize' }}>
                    {theme}
                  </span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '6px',
                    background: palette.themeSegBg,
                    padding: '4px',
                    borderRadius: '12px',
                  }}
                >
                  {themeOptions.map(opt => {
                    const active = theme === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTheme(opt.value)}
                        aria-pressed={active}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '4px',
                          padding: '8px 4px',
                          borderRadius: '9px',
                          border: 'none',
                          cursor: 'pointer',
                          background: active ? palette.themeActiveBg : 'transparent',
                          color: active ? palette.themeActiveColor : palette.themeInactiveColor,
                          boxShadow: active ? `0 1px 3px rgba(0,0,0,${isDark ? '0.4' : '0.12'})` : 'none',
                          fontSize: '11px',
                          fontWeight: 600,
                          transition: 'background 0.15s ease, color 0.15s ease',
                        }}
                      >
                        {opt.icon}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Now Playing */}
              <div
                className="cc-tile"
                style={{
                  padding: '16px',
                  background: palette.nowPlayingBg,
                }}
              >
                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                  {/* Album art */}
                  <div className="cc-album">
                    <img
                      src={currentTrack.image}
                      alt={currentTrack.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => {
                        const t = e.target as HTMLImageElement;
                        t.style.display = 'none';
                        const p = t.parentElement;
                        if (p)
                          p.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2)"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>`;
                      }}
                    />
                  </div>

                  {/* Title + artist */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: palette.title,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {currentTrack.title}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        color: palette.muted,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginTop: '2px',
                      }}
                    >
                      {currentTrack.artist}
                    </div>
                  </div>

                  {/* Play / pause */}
                  <button className="cc-play-btn" onClick={controls.toggle} aria-label={audioState.isPlaying ? 'Pause' : 'Play'}>
                    {audioState.isPlaying ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                    ) : (
                      <svg width="14" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M5 3l14 9-14 9V3z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Progress */}
                <div className="cc-progress-bar" onClick={handleSeek}>
                  <div className="cc-progress-fill" style={{ width: `${progressPercent}%` }}>
                    <div className="cc-progress-thumb" />
                  </div>
                </div>

                {/* Time + controls row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                  <span className="cc-mono" style={{ fontSize: '11px', color: palette.muted }}>
                    {formatTime(audioState.currentTime)}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <button className="cc-icon-btn" onClick={controls.prevTrack} aria-label="Previous">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 20L9 12l10-8v16z" />
                        <line x1="5" y1="4" x2="5" y2="20" />
                      </svg>
                    </button>
                    <button className="cc-icon-btn" onClick={controls.nextTrack} aria-label="Next">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 4l10 8-10 8V4z" />
                        <line x1="19" y1="4" x2="19" y2="20" />
                      </svg>
                    </button>
                  </div>

                  <span className="cc-mono" style={{ fontSize: '11px', color: palette.muted }}>
                    {formatTime(audioState.duration)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
