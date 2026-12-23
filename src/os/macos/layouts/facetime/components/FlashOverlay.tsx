type FlashOverlayProps = {
  show: boolean;
};

export const FlashOverlay = ({ show }: FlashOverlayProps) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      zIndex: 15,
      pointerEvents: 'none',
      background: '#fff',
      opacity: show ? 0.85 : 0,
      transition: show ? 'none' : 'opacity 0.35s ease-out',
    }}
  />
);
