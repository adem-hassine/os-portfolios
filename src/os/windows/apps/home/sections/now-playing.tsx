import { useAudioContext } from '@/providers';
import { t } from '@/os/windows/config/i18n';
import { Card } from '../ui';

/**
 * The "Now Playing" card. It drives the shell's shared audio provider, so the
 * transport here and the Media Player window stay in step.
 */
export function NowPlaying() {
  const { audioState, controls, currentTrack } = useAudioContext();
  const volume = audioState.isMuted ? 0 : audioState.volume;

  return (
    <Card className="flex gap-3">
      <img src={currentTrack.image} alt="" aria-hidden className="h-[68px] w-[68px] shrink-0 rounded-xl object-cover" />

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="min-w-0">
          <p className="text-[11px] text-slate-600 dark:text-slate-400">{t('home.nowPlaying')}</p>
          <p className="truncate text-[14px] font-semibold text-slate-900 dark:text-white">{currentTrack.title}</p>
          <p className="truncate text-[12px] text-slate-600 dark:text-slate-400">{currentTrack.artist}</p>
        </div>

        <div className="mt-2 flex items-center gap-2 text-slate-800 dark:text-white">
          <button type="button" onClick={controls.toggleMute} aria-label={t('quick.mute')} className="shrink-0">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
              <path d="M11 5L6.5 9H3v6h3.5L11 19V5z" strokeLinejoin="round" />
              {!audioState.isMuted && <path d="M15.5 9.5a3.5 3.5 0 010 5" strokeLinecap="round" />}
            </svg>
          </button>

          <button type="button" onClick={() => void controls.prevTrack()} aria-label="Previous track" className="shrink-0">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M7 6h2v12H7zM19 6v12l-9-6z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => void controls.toggle()}
            aria-label={audioState.isPlaying ? 'Pause' : 'Play'}
            className="shrink-0"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              {audioState.isPlaying ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>

          <button type="button" onClick={() => void controls.nextTrack()} aria-label="Next track" className="shrink-0">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M15 6h2v12h-2zM5 6l9 6-9 6z" />
            </svg>
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={e => controls.setVolume(Number(e.target.value))}
            aria-label={t('quick.volume')}
            className="home-slider ml-1 min-w-0 flex-1"
            style={{ ['--home-slider-fill' as string]: `${volume}%` }}
          />
        </div>
      </div>
    </Card>
  );
}

export default NowPlaying;
