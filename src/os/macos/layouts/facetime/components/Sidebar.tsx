import { useTheme } from '@/providers';
import { useStore } from '@/stores';
import { useTranslation } from 'react-i18next';
import { PERM, type FaceTimeState, type PermStatus } from '../types';
import { CameraIcon, SaveIcon } from './icons';
import { SidebarItem } from './SidebarItem';

type SidebarProps = {
  state: FaceTimeState;
  onTake: () => void;
  onSave: () => void;
  onSelect: (src: string) => void;
  permStatus: PermStatus;
  mobile?: boolean;
};

export const Sidebar = ({ state, onTake, onSave, onSelect, permStatus, mobile = false }: SidebarProps) => {
  const { t } = useTranslation('apps');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const images = useStore(store => store.faceTimeImages);
  const keys = Object.keys(images).sort((a, b) => Number(b) - Number(a));
  const cameraReady = permStatus === PERM.GRANTED;

  const palette = isDark
    ? {
        bg: 'rgba(30,30,30,0.82)',
        border: '1px solid rgba(255,255,255,0.06)',
        secondaryBtnBg: state.canSave ? '#636363' : '#444',
        sectionDivider: '1px solid rgba(255,255,255,0.06)',
        labelColor: 'rgba(255,255,255,0.4)',
        emptyColor: 'rgba(255,255,255,0.25)',
      }
    : {
        bg: 'rgba(245,245,247,0.92)',
        border: '1px solid rgba(0,0,0,0.08)',
        secondaryBtnBg: state.canSave ? '#e5e5ea' : '#ececef',
        sectionDivider: '1px solid rgba(0,0,0,0.08)',
        labelColor: 'rgba(0,0,0,0.45)',
        emptyColor: 'rgba(0,0,0,0.35)',
      };

  const secondaryBtnColor = isDark ? '#fff' : state.canSave ? '#111' : '#888';

  return (
    <div
      style={{
        position: mobile ? 'relative' : 'absolute',
        left: 0,
        top: 0,
        width: mobile ? '100%' : 280,
        height: mobile ? 'auto' : '100%',
        maxHeight: mobile ? '40vh' : '100%',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        background: palette.bg,
        backdropFilter: 'blur(40px) saturate(1.8)',
        borderRight: mobile ? 'none' : palette.border,
        borderBottom: mobile ? palette.border : 'none',
      }}
    >
      <div style={{ padding: mobile ? '12px' : '16px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          disabled={!cameraReady}
          onClick={onTake}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            width: '100%',
            padding: mobile ? '8px 0' : '7px 0',
            border: 'none',
            borderRadius: 7,
            cursor: cameraReady ? 'pointer' : 'not-allowed',
            background: cameraReady ? '#34a853' : isDark ? '#555' : '#c7c7cc',
            color: '#fff',
            fontSize: mobile ? 14 : 13,
            fontWeight: 500,
            opacity: cameraReady ? 1 : 0.6,
            transition: 'all .2s',
          }}
        >
          <CameraIcon size={15} />
          <span>{state.curImage ? t('ui.facetime.actions.retake') : t('ui.facetime.actions.takePicture')}</span>
        </button>

        <button
          disabled={!state.canSave}
          onClick={onSave}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            width: '100%',
            padding: mobile ? '8px 0' : '7px 0',
            border: 'none',
            borderRadius: 7,
            cursor: state.canSave ? 'pointer' : 'not-allowed',
            background: palette.secondaryBtnBg,
            color: secondaryBtnColor,
            fontSize: mobile ? 14 : 13,
            fontWeight: 500,
            opacity: state.canSave ? 1 : 0.55,
            transition: 'all .2s',
          }}
        >
          <SaveIcon size={14} />
          <span>{t('ui.facetime.actions.savePicture')}</span>
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: mobile ? '8px' : '8px 8px 12px',
          borderTop: palette.sectionDivider,
        }}
      >
        <div
          style={{
            padding: mobile ? '4px 8px 8px' : '4px 10px 8px',
            fontSize: mobile ? 12 : 11,
            color: palette.labelColor,
            fontWeight: 600,
            letterSpacing: 0.3,
            textTransform: 'uppercase',
          }}
        >
          {t('ui.facetime.sidebar.recent', { count: keys.length })}
        </div>

        {keys.length === 0 && (
          <div style={{ padding: '20px 10px', textAlign: 'center', color: palette.emptyColor, fontSize: mobile ? 13 : 12 }}>
            {t('ui.facetime.sidebar.noSavedPictures')}
          </div>
        )}

        {keys.map(key => (
          <SidebarItem key={key} dateKey={key} imgSrc={images[key]} active={state.curImage === images[key]} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
};
