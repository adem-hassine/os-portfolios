export const BOARD_SIZE = 4;
export const WIN_VALUE = 2048;

export type Direction = 'left' | 'right' | 'up' | 'down';

export interface Tile {
  id: number;
  value: number;
  row: number;
  col: number;
  isNew?: boolean;
  isMerged?: boolean;
}

export interface MoveResult {
  tiles: Tile[];
  absorbed: Tile[];
  scoreGained: number;
  moved: boolean;
  reached2048: boolean;
}

let nextTileId = 1;

export function resetTileIds(seed = 1): void {
  nextTileId = seed;
}

export function createTile(value: number, row: number, col: number, flags: Partial<Tile> = {}): Tile {
  return { id: nextTileId++, value, row, col, ...flags };
}

function emptyCells(tiles: Tile[]): Array<{ row: number; col: number }> {
  const occupied = new Set(tiles.map(t => `${t.row}:${t.col}`));
  const cells: Array<{ row: number; col: number }> = [];
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (!occupied.has(`${r}:${c}`)) cells.push({ row: r, col: c });
    }
  }
  return cells;
}

export function spawnTile(tiles: Tile[]): Tile[] {
  const empty = emptyCells(tiles);
  if (empty.length === 0) return tiles;
  const cell = empty[Math.floor(Math.random() * empty.length)];
  const value = Math.random() < 0.9 ? 2 : 4;
  return [...tiles, createTile(value, cell.row, cell.col, { isNew: true })];
}

export function createInitialTiles(): Tile[] {
  let tiles: Tile[] = [];
  tiles = spawnTile(tiles);
  tiles = spawnTile(tiles);
  return tiles;
}

interface LaneSlot {
  survivor: Tile;
  absorbedFrom?: Tile;
  finalPos: number;
}

function processLane(laneTiles: Tile[], traversal: 'forward' | 'backward'): LaneSlot[] {
  const out: LaneSlot[] = [];
  let nextPos = traversal === 'forward' ? 0 : BOARD_SIZE - 1;
  const step = traversal === 'forward' ? 1 : -1;

  for (const tile of laneTiles) {
    const last = out[out.length - 1];
    if (last && !last.absorbedFrom && last.survivor.value === tile.value) {
      out[out.length - 1] = {
        ...last,
        survivor: { ...last.survivor, value: last.survivor.value * 2, isMerged: true, isNew: false },
        absorbedFrom: tile,
      };
    } else {
      out.push({ survivor: tile, finalPos: nextPos });
      nextPos += step;
    }
  }
  return out;
}

export function move(tiles: Tile[], direction: Direction): MoveResult {
  const isRow = direction === 'left' || direction === 'right';
  const traversal = direction === 'left' || direction === 'up' ? 'forward' : 'backward';

  const newTiles: Tile[] = [];
  const absorbed: Tile[] = [];
  let scoreGained = 0;
  let moved = false;
  let reached2048 = false;

  for (let lane = 0; lane < BOARD_SIZE; lane++) {
    const laneTiles = tiles
      .filter(t => (isRow ? t.row : t.col) === lane)
      .sort((a, b) => {
        const aPos = isRow ? a.col : a.row;
        const bPos = isRow ? b.col : b.row;
        return traversal === 'forward' ? aPos - bPos : bPos - aPos;
      });

    const laneResult = processLane(laneTiles, traversal);

    for (const slot of laneResult) {
      const row = isRow ? lane : slot.finalPos;
      const col = isRow ? slot.finalPos : lane;
      const placedSurvivor: Tile = { ...slot.survivor, row, col, isNew: false };

      if (slot.survivor.row !== row || slot.survivor.col !== col) moved = true;

      if (slot.absorbedFrom) {
        moved = true;
        scoreGained += slot.survivor.value;
        if (slot.survivor.value >= WIN_VALUE) reached2048 = true;
        absorbed.push({ ...slot.absorbedFrom, row, col, isNew: false, isMerged: false });
      }

      newTiles.push(placedSurvivor);
    }
  }

  return { tiles: newTiles, absorbed, scoreGained, moved, reached2048 };
}

export function hasAvailableMoves(tiles: Tile[]): boolean {
  if (tiles.length < BOARD_SIZE * BOARD_SIZE) return true;
  for (const direction of ['left', 'right', 'up', 'down'] as Direction[]) {
    if (move(tiles, direction).moved) return true;
  }
  return false;
}

export function highestValue(tiles: Tile[]): number {
  let best = 0;
  for (const t of tiles) if (t.value > best) best = t.value;
  return best;
}
