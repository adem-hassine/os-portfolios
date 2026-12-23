import { AnimatePresence, motion, type Transition } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BOARD_SIZE, type Tile } from './engine';
import { useGame2048, useGame2048Keyboard } from './useGame2048';

const TILE_PALETTE_LIGHT: Record<number, { bg: string; fg: string }> = {
  2: { bg: '#EEE4DA', fg: '#776E65' },
  4: { bg: '#EDE0C8', fg: '#776E65' },
  8: { bg: '#F2B179', fg: '#FFFFFF' },
  16: { bg: '#F59563', fg: '#FFFFFF' },
  32: { bg: '#F67C5F', fg: '#FFFFFF' },
  64: { bg: '#F65E3B', fg: '#FFFFFF' },
  128: { bg: '#EDCF72', fg: '#FFFFFF' },
  256: { bg: '#EDCC61', fg: '#FFFFFF' },
  512: { bg: '#EDC850', fg: '#FFFFFF' },
  1024: { bg: '#EDC53F', fg: '#FFFFFF' },
  2048: { bg: '#EDC22E', fg: '#FFFFFF' },
};

const TILE_PALETTE_DARK: Record<number, { bg: string; fg: string }> = {
  2: { bg: '#3A3530', fg: '#F5EFE6' },
  4: { bg: '#46402F', fg: '#F5EFE6' },
  8: { bg: '#C77A4F', fg: '#FFFFFF' },
  16: { bg: '#CC6E48', fg: '#FFFFFF' },
  32: { bg: '#D0593E', fg: '#FFFFFF' },
  64: { bg: '#D24327', fg: '#FFFFFF' },
  128: { bg: '#C7A24A', fg: '#FFFFFF' },
  256: { bg: '#C99E3F', fg: '#FFFFFF' },
  512: { bg: '#CB9A30', fg: '#FFFFFF' },
  1024: { bg: '#CD972A', fg: '#FFFFFF' },
  2048: { bg: '#D09422', fg: '#FFFFFF' },
};

const SUPER_LIGHT = { bg: '#3C3A32', fg: '#FFFFFF' };
const SUPER_DARK = { bg: '#1E1B16', fg: '#FFFFFF' };

function tileColors(value: number, isDark: boolean): { bg: string; fg: string } {
  const palette = isDark ? TILE_PALETTE_DARK : TILE_PALETTE_LIGHT;
  if (palette[value]) return palette[value];
  return isDark ? SUPER_DARK : SUPER_LIGHT;
}

function fontSizeForValue(value: number, cell: number): number {
  const digits = String(value).length;
  if (digits <= 2) return cell * 0.45;
  if (digits === 3) return cell * 0.38;
  if (digits === 4) return cell * 0.3;
  return cell * 0.24;
}

interface TileViewProps {
  tile: Tile;
  cell: number;
  gap: number;
  isDark: boolean;
  zIndex: number;
}

function TileView({ tile, cell, gap, isDark, zIndex }: TileViewProps) {
  const { bg, fg } = tileColors(tile.value, isDark);
  const x = tile.col * (cell + gap);
  const y = tile.row * (cell + gap);

  const enterScale = tile.isNew ? 0 : tile.isMerged ? 0.6 : 1;
  const targetScale: number | number[] = tile.isMerged ? [1, 1.12, 1] : 1;
  const slide = { type: 'spring' as const, stiffness: 420, damping: 34 };
  const transition: Transition = tile.isMerged
    ? { x: slide, y: slide, scale: { duration: 0.18, times: [0, 0.55, 1] } }
    : tile.isNew
      ? { x: { duration: 0 }, y: { duration: 0 }, scale: { type: 'spring', stiffness: 360, damping: 22 } }
      : { x: slide, y: slide };

  return (
    <motion.div
      layout={false}
      initial={{ x, y, scale: enterScale, opacity: tile.isNew ? 0 : 1 }}
      animate={{ x, y, scale: targetScale, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      transition={transition}
      style={{
        position: 'absolute',
        width: cell,
        height: cell,
        borderRadius: Math.max(8, cell * 0.12),
        background: bg,
        color: fg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: fontSizeForValue(tile.value, cell),
        boxShadow: isDark ? '0 2px 6px rgba(0,0,0,0.45)' : '0 2px 4px rgba(0,0,0,0.12)',
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.02em',
        zIndex,
        willChange: 'transform',
      }}
    >
      {tile.value}
    </motion.div>
  );
}

interface ScoreBoxProps {
  label: string;
  value: number;
  isDark: boolean;
  accent?: boolean;
}

function ScoreBox({ label, value, isDark, accent }: ScoreBoxProps) {
  const bg = accent ? (isDark ? '#3F3325' : '#BBADA0') : isDark ? '#2A2722' : '#BBADA0';
  return (
    <div
      style={{
        background: bg,
        color: '#FFFFFF',
        borderRadius: 10,
        padding: '6px 14px',
        minWidth: 78,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: isDark ? '0 1px 2px rgba(0,0,0,0.4)' : '0 1px 2px rgba(0,0,0,0.15)',
      }}
    >
      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>{label}</span>
      <span style={{ fontSize: 18, fontWeight: 800, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>{value}</span>
    </div>
  );
}

interface ControlButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
  isDark: boolean;
}

function ControlButton({ label, onClick, disabled, primary, isDark }: ControlButtonProps) {
  const baseBg = primary ? (isDark ? '#8F7A66' : '#8F7A66') : isDark ? '#3D3934' : '#D6CDC4';
  const baseFg = primary ? '#FFFFFF' : isDark ? '#F5EFE6' : '#776E65';
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        background: baseBg,
        color: baseFg,
        border: 'none',
        borderRadius: 10,
        padding: '8px 14px',
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        boxShadow: isDark ? '0 1px 2px rgba(0,0,0,0.4)' : '0 1px 2px rgba(0,0,0,0.15)',
        transition: 'transform 0.12s ease, filter 0.12s ease',
      }}
      onMouseEnter={e => {
        if (!disabled) e.currentTarget.style.filter = 'brightness(1.08)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.filter = 'none';
      }}
      onMouseDown={e => {
        if (!disabled) e.currentTarget.style.transform = 'scale(0.96)';
      }}
      onMouseUp={e => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {label}
    </button>
  );
}

function useIsDarkMode(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains('dark'));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

export function Game2048() {
  const { t } = useTranslation('apps');
  const isDark = useIsDarkMode();
  const game = useGame2048();
  const [boardWrapper, setBoardWrapper] = useState<HTMLDivElement | null>(null);
  const [focusable, setFocusable] = useState<HTMLDivElement | null>(null);
  const [boardPixelSize, setBoardPixelSize] = useState(360);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!boardWrapper) return;
    const update = () => {
      const rect = boardWrapper.getBoundingClientRect();
      const next = Math.max(180, Math.floor(Math.min(rect.width, rect.height)));
      setBoardPixelSize(next);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(boardWrapper);
    return () => observer.disconnect();
  }, [boardWrapper]);

  useEffect(() => {
    focusable?.focus({ preventScroll: true });
  }, [focusable]);

  useGame2048Keyboard(focusable, game.move);

  const gap = Math.max(6, Math.round(boardPixelSize * 0.022));
  const padding = Math.max(8, Math.round(boardPixelSize * 0.028));
  const cell = Math.floor((boardPixelSize - padding * 2 - gap * (BOARD_SIZE - 1)) / BOARD_SIZE);
  const boardSize = cell * BOARD_SIZE + gap * (BOARD_SIZE - 1) + padding * 2;

  const cells = useMemo(() => {
    const grid: Array<{ row: number; col: number }> = [];
    for (let r = 0; r < BOARD_SIZE; r++) for (let c = 0; c < BOARD_SIZE; c++) grid.push({ row: r, col: c });
    return grid;
  }, []);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      const threshold = 24;
      if (Math.max(absX, absY) < threshold) return;
      if (absX > absY) game.move(dx > 0 ? 'right' : 'left');
      else game.move(dy > 0 ? 'down' : 'up');
    },
    [game],
  );

  const surfaceBg = isDark ? '#1F1B17' : '#FAF8F2';
  const boardBg = isDark ? '#2A2520' : '#BBADA0';
  const emptyCell = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(238,228,218,0.45)';
  const headingColor = isDark ? '#F5EFE6' : '#776E65';
  const hintColor = isDark ? 'rgba(245, 239, 230, 0.65)' : 'rgba(119, 110, 101, 0.78)';

  const overlay = game.won && !game.keptPlaying ? 'win' : game.gameOver ? 'over' : null;

  return (
    <div
      ref={setFocusable}
      tabIndex={0}
      onClick={() => focusable?.focus({ preventScroll: true })}
      style={{
        background: surfaceBg,
        color: headingColor,
        width: '100%',
        height: '100%',
        outline: 'none',
        display: 'flex',
        flexDirection: 'column',
        padding: 18,
        gap: 14,
        fontFamily: 'inherit',
        overflow: 'hidden',
      }}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>2048</h1>
          <p style={{ fontSize: 12, margin: 0, color: hintColor }}>{t('ui.game2048.tagline')}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ScoreBox label={t('ui.game2048.score')} value={game.score} isDark={isDark} />
          <ScoreBox label={t('ui.game2048.best')} value={game.bestScore} isDark={isDark} accent />
        </div>
      </header>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ fontSize: 12, color: hintColor, lineHeight: 1.4 }}>{t('ui.game2048.instructions')}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <ControlButton label={t('ui.game2048.undo')} onClick={game.undo} disabled={!game.canUndo} isDark={isDark} />
          <ControlButton label={t('ui.game2048.newGame')} onClick={game.newGame} isDark={isDark} primary />
        </div>
      </div>

      <div
        ref={setBoardWrapper}
        style={{
          flex: '1 1 auto',
          minHeight: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={{
            position: 'relative',
            width: boardSize,
            height: boardSize,
            background: boardBg,
            borderRadius: Math.max(12, boardSize * 0.035),
            padding,
            boxShadow: isDark ? '0 12px 32px rgba(0,0,0,0.55)' : '0 12px 32px rgba(95, 80, 65, 0.18)',
            touchAction: 'none',
          }}
        >
          {cells.map(({ row, col }) => (
            <div
              key={`bg-${row}-${col}`}
              style={{
                position: 'absolute',
                width: cell,
                height: cell,
                borderRadius: Math.max(8, cell * 0.12),
                background: emptyCell,
                left: padding + col * (cell + gap),
                top: padding + row * (cell + gap),
              }}
            />
          ))}

          <div
            style={{
              position: 'absolute',
              left: padding,
              top: padding,
              width: cell * BOARD_SIZE + gap * (BOARD_SIZE - 1),
              height: cell * BOARD_SIZE + gap * (BOARD_SIZE - 1),
            }}
          >
            <AnimatePresence>
              {game.absorbed.map(tile => (
                <TileView key={`absorbed-${tile.id}`} tile={tile} cell={cell} gap={gap} isDark={isDark} zIndex={1} />
              ))}
              {game.tiles.map(tile => (
                <TileView key={`tile-${tile.id}`} tile={tile} cell={cell} gap={gap} isDark={isDark} zIndex={tile.isMerged ? 3 : 2} />
              ))}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {overlay && (
              <motion.div
                key={overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 20,
                  borderRadius: Math.max(12, boardSize * 0.035),
                  background: overlay === 'win' ? 'rgba(237, 194, 46, 0.82)' : isDark ? 'rgba(20, 18, 15, 0.82)' : 'rgba(238, 228, 218, 0.86)',
                  backdropFilter: 'blur(4px)',
                  WebkitBackdropFilter: 'blur(4px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  color: overlay === 'win' ? '#FFFFFF' : isDark ? '#F5EFE6' : '#776E65',
                  padding: 18,
                  textAlign: 'center',
                }}
              >
                <motion.h2
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  style={{ fontSize: Math.min(44, boardSize * 0.12), fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}
                >
                  {overlay === 'win' ? t('ui.game2048.win') : t('ui.game2048.over')}
                </motion.h2>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {overlay === 'win' && <ControlButton label={t('ui.game2048.keepPlaying')} onClick={game.keepPlaying} isDark={isDark} />}
                  <ControlButton label={t('ui.game2048.tryAgain')} onClick={game.newGame} isDark={isDark} primary />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default Game2048;
