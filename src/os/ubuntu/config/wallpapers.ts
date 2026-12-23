export interface Wallpaper {
    name: string;
    light: string;
    dark: string;
}

const wallpapers: Wallpaper[] = [
    {
        name: "default",
        light: "/ubuntu/images/wallpapers/light-tiger.jpg",
        dark: "/ubuntu/images/wallpapers/darklion.png",
    },
];

export default wallpapers;
