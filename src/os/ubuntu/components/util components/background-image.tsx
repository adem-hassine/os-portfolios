import { useTheme } from '@/providers/ThemeProvider';
import wallpapers from '../../config/wallpapers';

interface BackgroundImageProps {
    img: string;
}

export default function BackgroundImage({ img }: BackgroundImageProps) {
    const { resolvedTheme } = useTheme();
    const wallpaper = wallpapers.find(w => w.name === img) ?? wallpapers[0];
    const url = resolvedTheme === 'dark' ? wallpaper.dark : wallpaper.light;
    return (
        <div style={{ backgroundImage: `url(${url})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPositionX: "center" }} className="bg-ubuntu-img absolute -z-10 top-0 right-0 overflow-hidden h-full w-full">
        </div>
    );
}
