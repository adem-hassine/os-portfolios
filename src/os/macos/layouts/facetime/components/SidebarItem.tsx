import { useTheme } from '@/providers';
import { useStore } from '@/stores';
import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { fmtTime } from '../utils/time';
import { LinkIcon, VideoIcon, XIcon } from './icons';

type SidebarItemProps = {
  dateKey: string;
  active: boolean;
  onSelect: (src: string) => void;
  imgSrc: string;
};

export const SidebarItem = ({ dateKey, active, onSelect, imgSrc }: SidebarItemProps) => {
  const { t } = useTranslation('apps');
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [hover, setHover] = useState(false);
  const delFaceTimeImage = useStore(store => store.delFaceTimeImage);

  const palette = isDark
    ? {
        activeBg: '#3d7a2e',
        hoverBg: 'rgba(255,255,255,0.06)',
        avatarBg: 'rgba(255,255,255,0.08)',
        titleColor: '#fff',
        subtitleColor: 'rgba(255,255,255,0.5)',
        delBg: 'rgba(255,255,255,0.1)',
        delColor: 'rgba(255,255,255,0.6)',
      }
    : {
        activeBg: 'rgba(52,168,83,0.16)',
        hoverBg: 'rgba(0,0,0,0.04)',
        avatarBg: 'rgba(0,0,0,0.06)',
        titleColor: '#111',
        subtitleColor: 'rgba(0,0,0,0.55)',
        delBg: 'rgba(0,0,0,0.06)',
        delColor: 'rgba(0,0,0,0.55)',
      };

  return (
    <button
      onClick={() => onSelect(imgSrc)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        padding: '8px 10px',
        borderRadius: 8,
        border: 'none',
        cursor: 'pointer',
        background: active ? palette.activeBg : hover ? palette.hoverBg : 'transparent',
        position: 'relative',
        textAlign: 'left',
        transition: 'background .15s',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          flexShrink: 0,
          background: palette.avatarBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {imgSrc ? <img src={imgSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <LinkIcon size={18} />}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: palette.titleColor, fontSize: 13, fontWeight: 500, lineHeight: '16px' }}>{t('ui.facetime.sidebar.linkTitle')}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: palette.subtitleColor, fontSize: 12, marginTop: 2 }}>
          <VideoIcon size={13} />
          <span>{t('ui.facetime.sidebar.linkSubtitle', { time: fmtTime(dateKey) })}</span>
        </div>
      </div>

      {hover && (
        <div
          onClick={(e: MouseEvent<HTMLDivElement>) => {
            e.stopPropagation();
            delFaceTimeImage(dateKey);
          }}
          style={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 22,
            height: 22,
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: palette.delBg,
            cursor: 'pointer',
            color: palette.delColor,
            transition: 'all .15s',
          }}
          onMouseEnter={(e: MouseEvent<HTMLDivElement>) => {
            e.currentTarget.style.background = 'rgba(255,60,60,0.7)';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e: MouseEvent<HTMLDivElement>) => {
            e.currentTarget.style.background = palette.delBg;
            e.currentTarget.style.color = palette.delColor;
          }}
        >
          <XIcon size={11} />
        </div>
      )}
    </button>
  );
};
