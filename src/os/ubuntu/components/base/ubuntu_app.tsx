import 'react'

interface UbuntuAppProps {
    id: string;
    isExternalApp?: boolean;
    url?: string;
    openApp: (id: string) => void;
    icon: string;
    name: string;
    // Launchpad opens apps on a single click; desktop icons keep double-click.
    openOnClick?: boolean;
}

export function UbuntuApp({ id, isExternalApp, url, openApp: openAppProp, icon, name, openOnClick }: UbuntuAppProps) {

    const openApp = () => {
        if (isExternalApp && url) {
            window.open(url, "_blank");
        } else {
            openAppProp(id);
        }
    }

    return (
        <div
            className="pointer-events-auto w-20 p-2 z-10 hover:bg-white/10 focus:bg-ub-orange focus:bg-opacity-50 focus:border-yellow-700 focus:border-opacity-100 border border-transparent outline-none rounded-lg select-none flex flex-col justify-start items-center text-center text-xs font-normal text-white relative gap-1.5"
            id={"app-" + id}
            onClick={openOnClick ? openApp : undefined}
            onDoubleClick={openOnClick ? undefined : openApp}
            tabIndex={0}
        >
            <div className="relative flex h-12 w-12 items-center justify-center">
                <img width="48px" height="48px" className="h-12 w-12 object-contain" src={icon} alt={"Ubuntu " + name} />
                {isExternalApp && (
                    <img
                        src="/ubuntu/themes/Yaru/status/arrow-up-right.svg"
                        alt="External Link"
                        className="w-3 h-3 absolute -bottom-0.5 -right-0.5"
                    />
                )}
            </div>
            <span className="flex h-7 w-full items-start justify-center overflow-hidden text-[11px] leading-tight break-words line-clamp-2 whitespace-normal">{name}</span>
        </div>
    )
}

export default UbuntuApp
