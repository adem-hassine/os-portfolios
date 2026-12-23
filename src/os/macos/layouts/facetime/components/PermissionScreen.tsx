import { useTheme } from '@/providers';
import { useTranslation } from 'react-i18next';
import { PERM, type PermStatus } from '../types';
import { ShieldIcon, VideoIcon } from './icons';

type PermissionScreenProps = {
  status: PermStatus;
  onRequest: () => void;
};

export const PermissionScreen = ({ status, onRequest }: PermissionScreenProps) => {
  const { t } = useTranslation('apps');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const isDenied = status === PERM.DENIED;
  const isError = status === PERM.ERROR;
  const isNoCamera = status === PERM.NO_CAMERA;
  const isRequesting = status === PERM.REQUESTING;
  const isProblem = isDenied || isError || isNoCamera;

  const palette = isDark
    ? {
        background: 'radial-gradient(ellipse at center, #2a2a2a 0%, #1a1a1a 100%)',
        titleColor: '#fff',
        bodyColor: 'rgba(255,255,255,0.5)',
        reloadBg: '#555',
        reloadColor: '#fff',
      }
    : {
        background: 'radial-gradient(ellipse at center, #ffffff 0%, #f1f1f4 100%)',
        titleColor: '#111',
        bodyColor: 'rgba(0,0,0,0.55)',
        reloadBg: '#e5e5ea',
        reloadColor: '#111',
      };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 5,
        background: palette.background,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          maxWidth: 320,
          textAlign: 'center',
          padding: 20,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isProblem ? 'rgba(255,59,48,0.12)' : 'rgba(52,168,83,0.12)',
            color: isProblem ? '#ff3b30' : '#34a853',
          }}
        >
          {isProblem ? <ShieldIcon size={40} /> : <VideoIcon size={36} />}
        </div>

        <div>
          <h2 style={{ margin: 0, color: palette.titleColor, fontSize: 18, fontWeight: 600 }}>
            {isDenied
              ? t('ui.facetime.permission.deniedTitle')
              : isNoCamera
                ? t('ui.facetime.permission.noCameraTitle')
                : isError
                  ? t('ui.facetime.permission.errorTitle')
                  : t('ui.facetime.permission.requiredTitle')}
          </h2>
          <p style={{ margin: '8px 0 0', color: palette.bodyColor, fontSize: 13, lineHeight: 1.5 }}>
            {isDenied
              ? t('ui.facetime.permission.deniedMessage')
              : isNoCamera
                ? t('ui.facetime.permission.noCameraMessage')
                : isError
                  ? t('ui.facetime.permission.errorMessage')
                  : t('ui.facetime.permission.requiredMessage')}
          </p>
        </div>

        {!isDenied && (
          <button
            onClick={onRequest}
            disabled={isRequesting}
            style={{
              padding: '9px 28px',
              border: 'none',
              borderRadius: 8,
              cursor: isRequesting ? 'wait' : 'pointer',
              background: '#34a853',
              color: '#fff',
              fontSize: 14,
              fontWeight: 500,
              opacity: isRequesting ? 0.7 : 1,
              transition: 'opacity .2s',
            }}
          >
            {isRequesting
              ? t('ui.facetime.permission.requesting')
              : isError || isNoCamera
                ? t('ui.facetime.permission.tryAgain')
                : t('ui.facetime.permission.allow')}
          </button>
        )}

        {isDenied && (
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '9px 28px',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              background: palette.reloadBg,
              color: palette.reloadColor,
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {t('ui.facetime.permission.reload')}
          </button>
        )}
      </div>
    </div>
  );
};
