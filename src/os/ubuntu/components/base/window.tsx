import React, { useState, useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import Settings from '../apps/settings';
import ReactGA from 'react-ga4';
import { displayTerminal } from '@/shared/apps/terminal'
import { useStore } from '@/stores';

export interface WindowProps {
    id: string;
    isFocused: boolean;
    minimized: boolean;
    title: string;
    screen: () => React.ReactNode;
    addFolder: ((name: string) => void) | null;
    openApp: (id: string) => void;
    changeBackgroundImage: (imgName: string) => void;
    bg_image_name: string;
    hideSideBar: (id: string, hide: boolean) => void;
    focus: (id: string) => void;
    hasMinimised: (id: string) => void;
    closed: (id: string) => void;
}

// Ubuntu desktop window: draggable, resizable, min/maximize-able.
export function Window({ id, isFocused, minimized, title, screen, addFolder, openApp, changeBackgroundImage, bg_image_name, hideSideBar, focus, hasMinimised, closed: closedProp }: WindowProps) {
    // React 19 removed findDOMNode; react-draggable needs an explicit nodeRef.
    const nodeRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

    const [cursorType, setCursorType] = useState<string>("cursor-default");
    const [width, setWidthState] = useState<number>(60);
    const [height, setHeightState] = useState<number>(85);
    const [closed, setClosed] = useState<boolean>(false);
    const [maximized, setMaximized] = useState<boolean>(false);
    // react-draggable is used in *controlled* mode so we own the window's
    // position. This lets maximize force translate(0,0) (the CSS class then
    // fills the viewport) instead of fighting react-draggable's inline
    // transform, which overrides even `!important` CSS.
    const [position, setPosition] = useState<{ x: number; y: number }>({ x: 60, y: 30 });
    const [parentSize, setParentSize] = useState<{ height: number; width: number }>({ height: 100, width: 100 });
    // Height of the top navbar, measured from the DOM so the maximized window sits
    // flush against it (the navbar's height depends on font/viewport, so a hardcoded
    // value drifts and leaves a gap or overlap).
    const [navHeight, setNavHeight] = useState<number>(30);

    // Mirrors of width/height kept in sync with state, so document-level
    // listeners (added once per drag/resize session) always read fresh values
    // instead of the stale closure from the render they were attached in.
    const widthRef = useRef<number>(width);
    const heightRef = useRef<number>(height);
    const updateWidth = (w: number) => { widthRef.current = w; setWidthState(w); }
    const updateHeight = (h: number) => { heightRef.current = h; setHeightState(h); }

    const resizeDir = useRef<string | null>(null);
    const resizeStartX = useRef<number>(0);
    const resizeStartY = useRef<number>(0);
    const resizeStartW = useRef<number>(0);
    const resizeStartH = useRef<number>(0);

    const resizeBoundries = (w = widthRef.current, h = heightRef.current) => {
        setParentSize({
            height: window.innerHeight //parent height
                - (window.innerHeight * (h / 100.0))  // this window's height
                - 28 // some padding
            ,
            width: window.innerWidth // parent width
                - (window.innerWidth * (w / 100.0)) //this window's width
        });
    }

    const setDefaultWindowDimenstion = () => {
        if (window.innerWidth < 640) {
            updateHeight(60); updateWidth(85);
            resizeBoundries(85, 60);
        }
        else {
            updateHeight(85); updateWidth(60);
            resizeBoundries(60, 85);
        }
    }

    const setWinowsPosition = () => {
        const r = document.querySelector("#" + id) as HTMLElement | null;
        if (!r) return;
        const rect = r.getBoundingClientRect();
        r.style.setProperty('--window-transform-x', rect.x.toFixed(1).toString() + "px");
        r.style.setProperty('--window-transform-y', (Number(rect.y.toFixed(1)) - 32).toString() + "px");
    }

    const checkOverlap = () => {
        const r = document.querySelector("#" + id) as HTMLElement | null;
        if (!r) return;
        const rect = r.getBoundingClientRect();
        if (rect.x < 50) {
            hideSideBar(id, true);
        }
        else {
            hideSideBar(id, false);
        }
    }

    const focusWindow = () => {
        focus(id);
    }

    const restoreWindow = () => {
        setDefaultWindowDimenstion();
        // Position is controlled by react-draggable via `position` state, so
        // dropping the maximized flag returns the window to its previous spot.
        setMaximized(false);
        checkOverlap();
    }

    const changeCursorToMove = () => {
        focusWindow();
        if (maximized) {
            restoreWindow();
        }
        setCursorType("cursor-move");
    }

    const changeCursorToDefault = () => {
        setCursorType("cursor-default");
    }

    // Controlled drag: keep our own position state in sync with react-draggable.
    const handleDrag = (_e: unknown, data: { x: number; y: number }) => {
        setPosition({ x: data.x, y: data.y });
        checkOverlap();
    }

    // --- Window resizing (drag the right / bottom edges or the corner) ---
    // Resizing keeps the top-left corner fixed and grows toward the bottom-right,
    // so it never fights react-draggable's transform on the window node.
    const onResizeMove = (e: MouseEvent) => {
        let w = widthRef.current;
        let h = heightRef.current;
        if (resizeDir.current?.includes('e')) {
            const dxPct = ((e.clientX - resizeStartX.current) / window.innerWidth) * 100;
            w = Math.min(Math.max(resizeStartW.current + dxPct, 25), 100);
        }
        if (resizeDir.current?.includes('s')) {
            const dyPct = ((e.clientY - resizeStartY.current) / window.innerHeight) * 100;
            h = Math.min(Math.max(resizeStartH.current + dyPct, 25), 96);
        }
        updateWidth(w); updateHeight(h);
        resizeBoundries(w, h);
    }

    const stopResize = () => {
        document.removeEventListener('mousemove', onResizeMove);
        document.removeEventListener('mouseup', stopResize);
    }

    const startResize = (e: React.MouseEvent, dir: string) => {
        e.preventDefault();
        e.stopPropagation();
        if (maximized) return;
        focusWindow();
        resizeDir.current = dir;
        resizeStartX.current = e.clientX;
        resizeStartY.current = e.clientY;
        resizeStartW.current = widthRef.current;
        resizeStartH.current = heightRef.current;
        document.addEventListener('mousemove', onResizeMove);
        document.addEventListener('mouseup', stopResize);
    }

    const minimizeWindow = () => {
        let posx = -310;
        if (maximized) {
            posx = -510;
        }
        setWinowsPosition();
        // get corrosponding sidebar app's position
        const sidebarEl = document.querySelector("#sidebar-" + id) as HTMLElement | null;
        if (!sidebarEl) return;
        const sidebBarApp = sidebarEl.getBoundingClientRect();

        const windowEl = document.querySelector("#" + id) as HTMLElement | null;
        if (!windowEl) return;
        windowEl.style.transform = `translate(${posx}px,${Number(sidebBarApp.y.toFixed(1)) - 240}px) scale(0.2)`;
        hasMinimised(id);
    }

    const maximizeWindow = () => {
        if (maximized) {
            restoreWindow();
        }
        else {
            focusWindow();
            // Remember the current position so restoreWindow can return here. The
            // maximized size + placement (below the navbar) is handled entirely by
            // the `.ubuntu-window-maximized` class so react-draggable can't undo it.
            setWinowsPosition();
            setMaximized(true);
            hideSideBar(id, true);
        }
    }

    const closeWindow = () => {
        setWinowsPosition();
        setClosed(true);
        hideSideBar(id, false);
        setTimeout(() => {
            closedProp(id)
        }, 300) // after 300ms this window will be unmounted from parent (Desktop)
    }

    useEffect(() => {
        setDefaultWindowDimenstion();

        // google analytics
        ReactGA.send({ hitType: "pageview", page: `/${id}`, title: "Custom Title" });

        // Keep the maximized window flush with the (content-sized) navbar.
        const measureNav = () => {
            const nav = document.querySelector('.main-navbar-vp') as HTMLElement | null;
            if (nav) setNavHeight(nav.getBoundingClientRect().height);
        };
        measureNav();

        // on window resize, resize boundary
        const handleResize = () => { resizeBoundries(); measureNav(); };
        window.addEventListener('resize', handleResize);

        return () => {
            ReactGA.send({ hitType: "pageview", page: "/desktop", title: "Custom Title" });

            window.removeEventListener('resize', handleResize);
            // In case the window unmounts mid-resize, drop the drag listeners.
            document.removeEventListener('mousemove', onResizeMove);
            document.removeEventListener('mouseup', stopResize);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Maximized sizing/placement is applied inline (not via a CSS class):
    // react-draggable clones this style and only appends its transform, and
    // inline styles reliably win the cascade here. Position is pinned to
    // translate(0,0) through the controlled `position` prop, so the window
    // fills the viewport just below the top navbar.
    const style = maximized
        ? { position: 'fixed' as const, top: navHeight, left: 0, width: '100vw', height: `calc(100vh - ${navHeight}px)`, borderRadius: 0 }
        : { width: `${width}%`, height: `${height}%` };
    return (
        <Draggable
            nodeRef={nodeRef}
            axis="both"
            handle=".bg-ubuntu-titlebar"
            grid={[1, 1]}
            scale={1}
            onStart={changeCursorToMove}
            onStop={changeCursorToDefault}
            onDrag={handleDrag}
            allowAnyClick={false}
            position={maximized ? { x: 0, y: 0 } : position}
            bounds={{ left: 0, top: 28, right: parentSize.width, bottom: parentSize.height }}
        >
            <div ref={nodeRef} style={style}
                className={cursorType + " " + (closed ? " closed-window " : "") + (maximized ? " rounded-none" : " rounded-lg rounded-b-none") + (minimized ? " opacity-0 invisible duration-200 " : "") + (isFocused ? " z-30 " : " z-20 notFocused") + " opened-window overflow-hidden min-w-1/4 min-h-1/4 main-window absolute window-shadow border-black border-opacity-40 border border-t-0 flex flex-col"}
                id={id}
            >
                {!maximized && (
                    <>
                        <div onMouseDown={(e) => startResize(e, 'e')} className="absolute top-0 right-0 h-full w-1 cursor-e-resize z-40" />
                        <div onMouseDown={(e) => startResize(e, 's')} className="absolute bottom-0 left-0 w-full h-1 cursor-s-resize z-40" />
                        <div onMouseDown={(e) => startResize(e, 'se')} className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-40" />
                    </>
                )}
                <WindowTopBar
                    title={title}
                    appId={id}
                    editButtons={
                        <WindowEditButtons minimize={minimizeWindow} maximize={maximizeWindow} isMaximised={maximized} close={closeWindow} id={id} />
                    }
                />
                {(id === "settings"
                    ? <Settings changeBackgroundImage={changeBackgroundImage} currBgImgName={bg_image_name} />
                    : <WindowMainScreen screen={screen}
                        addFolder={id === "terminal" ? addFolder : null}
                        openApp={openApp} />)}
            </div>
        </Draggable >
    )
}

export default Window

// Window's title bar
interface WindowTopBarProps {
    title: string;
    appId: string;
    editButtons: React.ReactNode;
}

export function WindowTopBar({ title, appId, editButtons }: WindowTopBarProps) {
    // Sidebar registration is per-app: absent key means "this window has no sidebar",
    // and we hide the hamburger entirely instead of toggling nothing.
    const hasSidebar = useStore(s => appId in s.sidebarOpenByApp);
    const toggleSidebar = useStore(s => s.toggleSidebar);
    const onHamburger = (e: React.MouseEvent) => {
        // Prevent the title-bar drag handler (react-draggable) from claiming
        // the click and starting a phantom drag on button press.
        e.stopPropagation();
        toggleSidebar(appId);
    };
    return (
        <div className="bg-ubuntu-titlebar border-t-2 border-white border-opacity-5 h-9 px-2 text-white w-full select-none rounded-b-none flex items-center">
            <div className="flex items-center justify-start w-24 min-w-[6rem]">
                {hasSidebar && (
                    <button
                        type="button"
                        onMouseDown={e => e.stopPropagation()}
                        onClick={onHamburger}
                        className="flex items-center justify-center h-7 w-7 focus:outline-none opacity-80 hover:opacity-100"
                        aria-label="Toggle sidebar"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" className="h-4 w-4" fill="white" aria-hidden="true">
                            <rect x="2" y="3.5" width="12" height="1.5" rx="0.75" />
                            <rect x="2" y="7.25" width="12" height="1.5" rx="0.75" />
                            <rect x="2" y="11" width="12" height="1.5" rx="0.75" />
                        </svg>
                    </button>
                )}
            </div>
            <div className="flex-1 flex justify-center items-center text-sm font-bold text-white truncate px-2">{title}</div>
            <div className="flex items-center justify-end w-24 min-w-[6rem]">{editButtons}</div>
        </div>
    )
}

interface WindowEditButtonsProps {
    minimize: () => void;
    maximize: () => void;
    isMaximised: boolean;
    close: () => void;
    id: string;
}

export function WindowEditButtons({ minimize, maximize, isMaximised, close, id }: WindowEditButtonsProps) {
    return (
        <div className="select-none flex items-center justify-end gap-3">
            <span className="flex justify-center items-center h-6 w-6 cursor-pointer opacity-80 hover:opacity-100" onClick={minimize}>
                <img
                    src="/ubuntu/themes/Yaru/window/window-minimize-symbolic.svg"
                    alt="ubuntu window minimize"
                    className="h-5 w-5 inline ubuntu-chrome-icon"
                />
            </span>
            {
                (isMaximised
                    ?
                    <span className="flex justify-center items-center h-6 w-6 cursor-pointer opacity-80 hover:opacity-100" onClick={maximize}>
                        <img
                            src="/ubuntu/themes/Yaru/window/window-restore-symbolic.svg"
                            alt="ubuntu window restore"
                            className="h-5 w-5 inline ubuntu-chrome-icon"
                        />
                    </span>
                    :
                    <span className="flex justify-center items-center h-6 w-6 cursor-pointer opacity-80 hover:opacity-100" onClick={maximize}>
                        <img
                            src="/ubuntu/themes/Yaru/window/window-maximize-symbolic.svg"
                            alt="ubuntu window maximize"
                            className="h-5 w-5 inline ubuntu-chrome-icon"
                        />
                    </span>
                )
            }
            <button tabIndex={-1} id={`close-${id}`} className="focus:outline-none cursor-default bg-ub-orange bg-opacity-90 hover:bg-opacity-100 rounded-full flex justify-center items-center h-6 w-6" onClick={close}>
                <img
                    src="/ubuntu/themes/Yaru/window/window-close-symbolic.svg"
                    alt="ubuntu window close"
                    className="h-5 w-5 inline"
                />
            </button>
        </div>
    )
}

interface WindowMainScreenProps {
    screen: () => React.ReactNode;
    addFolder: ((name: string) => void) | null;
    openApp: (id: string) => void;
}

export function WindowMainScreen({ screen, addFolder, openApp }: WindowMainScreenProps) {
    return (
        <div className="w-full flex-grow z-20 max-h-full overflow-y-auto windowMainScreen bg-ubuntu-window">
            {addFolder ? displayTerminal(addFolder, openApp) : screen()}
        </div>
    )
}
