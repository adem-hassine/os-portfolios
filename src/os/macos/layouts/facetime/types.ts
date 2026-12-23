export const PERM = { IDLE: 0, REQUESTING: 1, GRANTED: 2, DENIED: 3, ERROR: 4, NO_CAMERA: 5 } as const;

export type PermStatus = (typeof PERM)[keyof typeof PERM];

export type FaceTimeState = {
  canSave: boolean;
  curImage: string | null;
};

export type IconProps = {
  size?: number;
};
