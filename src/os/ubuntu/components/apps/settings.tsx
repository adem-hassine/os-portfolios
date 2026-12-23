import { useTheme } from '@/providers/ThemeProvider';
import wallpapers from '../../config/wallpapers';

interface SettingsProps {
    changeBackgroundImage?: (imgName: string) => void;
    currBgImgName?: string;
}

export function Settings({ changeBackgroundImage: changeBackgroundImageProp, currBgImgName }: SettingsProps) {
    const { resolvedTheme } = useTheme();
    const current = wallpapers.find(w => w.name === currBgImgName) ?? wallpapers[0];
    const previewUrl = resolvedTheme === 'dark' ? current.dark : current.light;

    const handleSelect = (name: string) => {
        changeBackgroundImageProp?.(name);
    };

    return (
        <div className={"w-full flex-col flex-grow z-20 max-h-full overflow-y-auto windowMainScreen select-none bg-ub-cool-grey"}>
            <div className=" md:w-2/5 w-2/3 h-1/3 m-auto my-4" style={{ backgroundImage: `url(${previewUrl})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center center" }}>
            </div>
            <div className="flex flex-wrap justify-center items-center border-t border-gray-900">
                {wallpapers.map((wallpaper) => {
                    const thumbUrl = resolvedTheme === 'dark' ? wallpaper.dark : wallpaper.light;
                    const isSelected = wallpaper.name === (current.name);
                    return (
                        <div
                            key={wallpaper.name}
                            tabIndex={1}
                            onFocus={() => handleSelect(wallpaper.name)}
                            className={(isSelected ? " border-yellow-700 " : " border-transparent ") + " md:px-28 md:py-20 md:m-4 m-2 px-14 py-10 outline-none border-4 border-opacity-80"}
                            style={{ backgroundImage: `url(${thumbUrl})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center center" }}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default Settings;

export const displaySettings = () => {
    return <Settings />;
};
