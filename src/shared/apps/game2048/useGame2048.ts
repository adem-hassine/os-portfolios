import { useCallback, useEffect, useRef, useState } from 'react';
import { createInitialTiles, hasAvailableMoves, move as engineMove, spawnTile, type Direction, type Tile } from './engine';

const BEST_SCORE_KEY = 'game2048:bestScore';
const MERGE_ANIMATION_MS = 180;
const MAX_UNDO_HISTORY = 20;

interface HistoryEntry {
  tiles: Tile[];
  score: number;
  won: boolean;
  keptPlaying: boolean;
}

export interface Game2048Api {
  tiles: Tile[];
  absorbed: Tile[];
  score: number;
  bestScore: number;
  won: boolean;
  gameOver: boolean;
  keptPlaying: boolean;
  canUndo: boolean;
  move: (direction: Direction) => void;
  newGame: () => void;
  undo: () => void;
  keepPlaying: () => void;
}

function readBestScore(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw === null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeBestScore(value: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(value));
  } catch {
    // ignore quota/permission errors
  }
}

export function useGame2048(): Game2048Api {
  const [tiles, setTiles] = useState<Tile[]>(() => createInitialTiles());
  const [absorbed, setAbsorbed] = useState<Tile[]>([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => readBestScore());
  const [won, setWon] = useState(false);
  const [keptPlaying, setKeptPlaying] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const absorbTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (absorbTimer.current !== null) clearTimeout(absorbTimer.current);
    };
  }, []);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      writeBestScore(score);
    }
  }, [score, bestScore]);

  const clearAbsorbedSoon = useCallback(() => {
    if (absorbTimer.current !== null) clearTimeout(absorbTimer.current);
    absorbTimer.current = setTimeout(() => {
      setAbsorbed([]);
      absorbTimer.current = null;
    }, MERGE_ANIMATION_MS);
  }, []);

  const applyMove = useCallback(
    (direction: Direction) => {
      setTiles(prevTiles => {
        const result = engineMove(prevTiles, direction);
        if (!result.moved) return prevTiles;

        setHistory(prev => {
          const next = [...prev, { tiles: prevTiles, score, won, keptPlaying }];
          if (next.length > MAX_UNDO_HISTORY) next.shift();
          return next;
        });

        setScore(prev => prev + result.scoreGained);
        setAbsorbed(result.absorbed);
        clearAbsorbedSoon();

        if (result.reached2048 && !won) setWon(true);

        return spawnTile(result.tiles);
      });
    },
    [clearAbsorbedSoon, keptPlaying, score, won],
  );

  const newGame = useCallback(() => {
    if (absorbTimer.current !== null) {
      clearTimeout(absorbTimer.current);
      absorbTimer.current = null;
    }
    setTiles(createInitialTiles());
    setAbsorbed([]);
    setScore(0);
    setWon(false);
    setKeptPlaying(false);
    setHistory([]);
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.length === 0) return prev;
      const next = prev.slice(0, -1);
      const last = prev[prev.length - 1];
      if (absorbTimer.current !== null) {
        clearTimeout(absorbTimer.current);
        absorbTimer.current = null;
      }
      setTiles(last.tiles.map(t => ({ ...t, isNew: false, isMerged: false })));
      setAbsorbed([]);
      setScore(last.score);
      setWon(last.won);
      setKeptPlaying(last.keptPlaying);
      return next;
    });
  }, []);

  const keepPlaying = useCallback(() => {
    setKeptPlaying(true);
  }, []);

  const movesAvailable = hasAvailableMoves(tiles);
  const gameOver = !movesAvailable;
  const winOverlayActive = won && !keptPlaying;

  const move = useCallback(
    (direction: Direction) => {
      if (winOverlayActive || !movesAvailable) return;
      applyMove(direction);
    },
    [applyMove, winOverlayActive, movesAvailable],
  );

  return {
    tiles,
    absorbed,
    score,
    bestScore,
    won,
    gameOver,
    keptPlaying,
    canUndo: history.length > 0,
    move,
    newGame,
    undo,
    keepPlaying,
  };
}

const KEY_MAP: Record<string, Direction> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
  a: 'left',
  A: 'left',
  d: 'right',
  D: 'right',
  w: 'up',
  W: 'up',
  s: 'down',
  S: 'down',
};

export function useGame2048Keyboard(target: HTMLElement | null, onMove: (direction: Direction) => void): void {
  useEffect(() => {
    if (!target) return;
    const handler = (event: KeyboardEvent) => {
      const direction = KEY_MAP[event.key];
      if (!direction) return;
      event.preventDefault();
      onMove(direction);
    };
    target.addEventListener('keydown', handler);
    return () => target.removeEventListener('keydown', handler);
  }, [target, onMove]);
}
