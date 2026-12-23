import { useState, useRef } from "react";

interface SideBarAppProps {
    id: string;
    isMinimized: Record<string, boolean>;
    isClose: Record<string, boolean>;
    isFocus: Record<string, boolean>;
    openApp: (id: string) => void;
    icon: string;
    title: string;
}

export function SideBarApp({ id, isMinimized, isClose, isFocus, openApp: openAppProp, icon, title }: SideBarAppProps) {
    const [showTitle, setShowTitle] = useState<boolean>(false);
    const [scaleImage, setScaleImage] = useState<boolean>(false);
    const scaleTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const triggerScaleImage = () => {
        if (scaleTimeout.current) clearTimeout(scaleTimeout.current);
        scaleTimeout.current = setTimeout(() => {
            setScaleImage(false);
        }, 1000);
        setScaleImage(true);
    }

    const openApp = () => {
        if (!isMinimized[id] && isClose[id]) {
            triggerScaleImage();
        }
        openAppProp(id);
        setShowTitle(false);
    };

    return (
        <div
            tabIndex={0}
            onClick={openApp}
            onMouseEnter={() => {
                setShowTitle(true);
            }}
            onMouseLeave={() => {
                setShowTitle(false);
            }}
            className={(isClose[id] === false && isFocus[id] ? "bg-white bg-opacity-10 " : "") + " w-auto p-2 outline-none relative transition hover:bg-white hover:bg-opacity-10 rounded m-1"}
            id={"sidebar-" + id}
        >
            <img width="28px" height="28px" className="w-7" src={icon} alt="Ubuntu App Icon" />
            <img className={(scaleImage ? " scale " : "") + " scalable-app-icon w-7 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"} src={icon} alt="" />
            {
                (
                    isClose[id] === false
                        ? <div className=" w-1 h-1 absolute left-0 top-1/2 bg-ub-orange rounded-sm"></div>
                        : null
                )
            }
            <div
                className={
                    (showTitle ? " visible " : " invisible ") +
                    " w-max py-0.5 px-1.5 absolute top-1.5 left-full ml-3 m-1 text-sm bg-ub-grey bg-opacity-70 border-gray-400 border border-opacity-40 rounded-md"
                }
                style={{ color: '#666666' }}
            >
                {title}
            </div>
        </div>
    );
}

export default SideBarApp;
