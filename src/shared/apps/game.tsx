import Game2048 from '@/shared/apps/game2048/game2048';

// 2048 game — reuses the macOS desktop's game component (GNOME ships a 2048 too).
export default function Game() {
    return (
        <div className="w-full h-full bg-ub-cool-grey overflow-auto flex items-start justify-center">
            <Game2048 />
        </div>
    );
}

export const displayGame = () => <Game />;
