import { Music } from '@/shared/apps/music-player/music';

// Music player — reuses the macOS Music player component verbatim so the design
// matches the macOS desktop exactly, filling 100% of the Ubuntu window.
export default function MusicApp() {
    return (
        <div className="h-full w-full overflow-hidden bg-ub-cool-grey">
            <Music />
        </div>
    );
}

export const displayMusic = () => <MusicApp />;
