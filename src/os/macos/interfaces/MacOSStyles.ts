export interface StyleDictionary {
  [key: string]: React.CSSProperties;
}
export interface MacActions {
  setLogin: (value: boolean | ((prevVar: boolean) => boolean)) => void;
  shutMac: () => void;
  restartMac: () => void;
  sleepMac: () => void;
  setError: (error: boolean) => void;
}
