import { useTheme } from '@/providers';
import { useWindowSize } from '@/shared/hooks';
import { useStore } from '@/stores';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlashOverlay } from './components/FlashOverlay';
import { PermissionScreen } from './components/PermissionScreen';
import { Sidebar } from './components/Sidebar';
import { PERM, type FaceTimeState, type PermStatus } from './types';

export default function FaceTime() {
  const { t } = useTranslation('apps');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [permStatus, setPermStatus] = useState<PermStatus>(PERM.IDLE);
  const [state, setState] = useState<FaceTimeState>({ canSave: false, curImage: null });
  const [flash, setFlash] = useState(false);
  const addFaceTimeImage = useStore(store => store.addFaceTimeImage);
  const { winWidth } = useWindowSize();
  const isMobile = winWidth < 640;

  const attachStream = useCallback(async (stream: MediaStream) => {
    streamRef.current = stream;
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    }
  }, []);

  const getCameraStream = useCallback(async () => {
    const preferredConstraints = {
      video: { facingMode: 'user', aspectRatio: 16 / 9, width: { ideal: 1280 } },
      audio: false,
    } as const;

    const fallbackConstraints = {
      video: true,
      audio: false,
    } as const;

    try {
      return await navigator.mediaDevices.getUserMedia(preferredConstraints);
    } catch (err: unknown) {
      if (err instanceof DOMException && (err.name === 'NotFoundError' || err.name === 'OverconstrainedError')) {
        return await navigator.mediaDevices.getUserMedia(fallbackConstraints);
      }

      throw err;
    }
  }, []);

  const requestCamera = useCallback(async () => {
    setPermStatus(PERM.REQUESTING);
    try {
      const stream = await getCameraStream();
      await attachStream(stream);
      setPermStatus(PERM.GRANTED);
    } catch (err: unknown) {
      if (err instanceof DOMException && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
        setPermStatus(PERM.DENIED);
      } else if (err instanceof DOMException && err.name === 'NotFoundError') {
        setPermStatus(PERM.NO_CAMERA);
      } else {
        console.error('Camera error:', err);
        setPermStatus(PERM.ERROR);
      }
    }
  }, [attachStream, getCameraStream]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t: MediaStreamTrack) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (!state.curImage && permStatus === PERM.GRANTED && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [state.curImage, permStatus]);

  const takeScreenshot = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return null;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.92);
  }, []);

  const handleTake = useCallback(() => {
    if (state.curImage) {
      setState({ curImage: null, canSave: false });
    } else {
      const src = takeScreenshot();
      if (src) {
        setFlash(true);
        setTimeout(() => setFlash(false), 60);
        setState({ curImage: src, canSave: true });
      }
    }
  }, [state.curImage, takeScreenshot]);

  const handleSave = useCallback(() => {
    if (state.curImage && state.canSave) {
      addFaceTimeImage(state.curImage);
      setState({ curImage: null, canSave: false });
    }
  }, [addFaceTimeImage, state]);

  const handleSelect = useCallback((src: string) => {
    setState({ curImage: src, canSave: false });
  }, []);

  const showPermScreen = permStatus !== PERM.GRANTED;

  const shellBg = isDark ? '#1a1a1a' : '#f4f4f6';
  const stageBg = isDark ? '#111' : '#0b0b0b';
  const shellText = isDark ? '#fff' : '#111';

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: shellBg,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
        color: shellText,
        userSelect: 'none',
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <Sidebar state={state} onTake={handleTake} onSave={handleSave} onSelect={handleSelect} permStatus={permStatus} mobile={isMobile} />

      <div
        style={{
          position: isMobile ? 'relative' : 'absolute',
          flex: 1,
          minWidth: 0,
          minHeight: 0,
          left: isMobile ? 0 : 280,
          top: 0,
          right: 0,
          bottom: 0,
          width: isMobile ? '100%' : 'auto',
          height: isMobile ? 'auto' : '100%',
          background: stageBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {showPermScreen ? (
          <PermissionScreen status={permStatus} onRequest={requestCamera} />
        ) : (
          <>
            <FlashOverlay show={flash} />

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scaleX(-1)',
                display: state.curImage ? 'none' : 'block',
              }}
            />

            {state.curImage && (
              <img src={state.curImage} alt={t('ui.facetime.capturedAlt')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}

            {!state.curImage && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(0,0,0,0.55)',
                  backdropFilter: 'blur(12px)',
                  padding: '6px 16px',
                  borderRadius: 20,
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.6)',
                  whiteSpace: 'nowrap',
                }}
              >
                {t('ui.facetime.liveHint')}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
