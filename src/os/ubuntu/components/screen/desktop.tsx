import React, { useState, useEffect, useRef } from 'react';
import BackgroundImage from '../util components/background-image';
import SideBar from './side_bar';
import apps, { type AppConfig } from '../../apps.config';
import Window from '../base/window';
import UbuntuApp from '../base/ubuntu_app';
import AllApplications from './all-applications'
import DesktopMenu from '../context menus/desktop-menu';
import DefaultMenu from '../context menus/default';
import $ from 'jquery';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';
import { appTitle } from '@/shared/apps/config/i18n';
import { useStore } from '@/stores';
import { UBUNTU_ROUTES } from '../../routes';

interface DesktopProps {
    initialApp?: string;
    onAppChange: (id: string | null) => void;
    changeBackgroundImage: (imgName: string) => void;
    bg_image_name: string;
}

type BoolMap = Record<string, boolean>;

export function Desktop({ initialApp, onAppChange, changeBackgroundImage, bg_image_name }: DesktopProps) {
    const navigate = useNavigate();
    const appStack = useRef<string[]>([]);
    const initFavourite = useRef<BoolMap>({});

    const [focusedWindows, setFocusedWindows] = useState<BoolMap>({});
    const [closedWindows, setClosedWindows] = useState<BoolMap>({});
    const [allAppsView, setAllAppsView] = useState(false);
    const [overlappedWindows, setOverlappedWindows] = useState<BoolMap>({});
    const [disabledApps, setDisabledApps] = useState<BoolMap>({});
    const [favouriteApps, setFavouriteApps] = useState<BoolMap>({});
    const [sidebarHidden, setSidebarHidden] = useState(false);
    const [minimizedWindows, setMinimizedWindows] = useState<BoolMap>({});
    const [desktopApps, setDesktopApps] = useState<string[]>([]);
    const [contextMenus, setContextMenus] = useState<BoolMap>({
        desktop: false,
        default: false,
    });
    const [showNameBar, setShowNameBar] = useState(false);

    // Keep the URL in sync with the currently active Ubuntu window.
    const syncUrl = (appId: string | undefined) => {
        if (onAppChange) onAppChange(appId ?? null);
    }

    const fetchAppsData = () => {
        const focused_windows: BoolMap = {}, closed_windows: BoolMap = {}, disabled_apps: BoolMap = {}, favourite_apps: BoolMap = {}, overlapped_windows: BoolMap = {}, minimized_windows: BoolMap = {};
        const desktop_apps: string[] = [];
        apps.forEach((app) => {
            focused_windows[app.id] = false;
            closed_windows[app.id] = true;
            disabled_apps[app.id] = app.disabled;
            favourite_apps[app.id] = app.favourite;
            overlapped_windows[app.id] = false;
            minimized_windows[app.id] = false;
            if (app.desktop_shortcut) desktop_apps.push(app.id);
        });
        setFocusedWindows(focused_windows);
        setClosedWindows(closed_windows);
        setDisabledApps(disabled_apps);
        setFavouriteApps(favourite_apps);
        setOverlappedWindows(overlapped_windows);
        setMinimizedWindows(minimized_windows);
        setDesktopApps(desktop_apps);
        initFavourite.current = { ...favourite_apps };
    }

    const updateAppsData = () => {
        setFocusedWindows(prev => {
            const next: BoolMap = {};
            apps.forEach(app => { next[app.id] = prev[app.id]; });
            return next;
        });
        setMinimizedWindows(prev => {
            const next: BoolMap = {};
            apps.forEach(app => { next[app.id] = prev[app.id]; });
            return next;
        });
        setDisabledApps(() => {
            const next: BoolMap = {};
            apps.forEach(app => { next[app.id] = app.disabled; });
            return next;
        });
        setClosedWindows(prev => {
            const next: BoolMap = {};
            apps.forEach(app => { next[app.id] = prev[app.id]; });
            return next;
        });
        const favourite_apps: BoolMap = {};
        apps.forEach(app => { favourite_apps[app.id] = app.favourite; });
        setFavouriteApps(favourite_apps);
        const desktop_apps: string[] = [];
        apps.forEach(app => { if (app.desktop_shortcut) desktop_apps.push(app.id); });
        setDesktopApps(desktop_apps);
        initFavourite.current = { ...favourite_apps };
    }

    const checkForNewFolders = () => {
        let new_folders = localStorage.getItem('new_folders');
        if (new_folders === null) {
            localStorage.setItem("new_folders", JSON.stringify([]));
        }
        else {
            const parsed = JSON.parse(new_folders) as { id: string; name: string }[];
            parsed.forEach((folder) => {
                apps.push({
                    id: `new-folder-${folder.id}`,
                    title: folder.name,
                    icon: '/ubuntu/themes/Yaru/system/folder.png',
                    disabled: true,
                    favourite: false,
                    desktop_shortcut: true,
                    screen: () => null,
                } as AppConfig);
            });
            updateAppsData();
        }
    }

    const hideSideBar = (objId: string | null, hide: boolean) => {
        if (hide === sidebarHidden) return;

        if (objId === null) {
            if (hide === false) {
                setSidebarHidden(false);
            }
            else {
                for (const key in overlappedWindows) {
                    if (overlappedWindows[key]) {
                        setSidebarHidden(true);
                        return;
                    }  // if any window is overlapped then hide the SideBar
                }
            }
            return;
        }

        if (hide === false) {
            for (const key in overlappedWindows) {
                if (overlappedWindows[key] && key !== objId) return; // if any window is overlapped then don't show the SideBar
            }
        }

        setSidebarHidden(hide);
        setOverlappedWindows(prev => ({ ...prev, [objId]: hide }));
    }

    const checkAllMinimised = (): boolean => {
        let result = true;
        for (const key in minimizedWindows) {
            if (!closedWindows[key]) {
                result = result && minimizedWindows[key];
            }
        }
        return result;
    }

    const focus = (objId: string) => {
        setFocusedWindows(prev => {
            const next = { ...prev, [objId]: true };
            for (const key in next) {
                if (key !== objId) next[key] = false;
            }
            return next;
        });
    }

    const giveFocusToLastApp = () => {
        // if there is atleast one app opened, give it focus
        if (!checkAllMinimised()) {
            for (const index in appStack.current) {
                if (!minimizedWindows[appStack.current[index]]) {
                    focus(appStack.current[index]);
                    break;
                }
            }
        }
    }

    const hasMinimised = (objId: string) => {
        // remove focus and minimise this window
        setMinimizedWindows(prev => ({ ...prev, [objId]: true }));
        setFocusedWindows(prev => ({ ...prev, [objId]: false }));

        hideSideBar(null, false);

        giveFocusToLastApp();
    }

    const openApp = (objId: string) => {

        // google analytics
        ReactGA.event({
            category: `Open App`,
            action: `Opened ${objId} window`
        });

        // if the app is disabled
        if (disabledApps[objId]) return;

        // "My Computer" is an easter egg: instead of opening a window it drops
        // you straight onto the Ubuntu-styled 404 screen.
        if (objId === 'computer') {
            navigate(UBUNTU_ROUTES.ERROR);
            return;
        }

        // reflect the active window in the URL (/ubuntu/:appId)
        syncUrl(objId);

        if (minimizedWindows[objId]) {
            // focus this app's window
            focus(objId);

            // set window's last position
            const r = document.querySelector("#" + objId) as HTMLElement | null;
            if (r) r.style.transform = `translate(${r.style.getPropertyValue("--window-transform-x")},${r.style.getPropertyValue("--window-transform-y")}) scale(1)`;

            // tell childs that his app has been not minimised
            setMinimizedWindows(prev => ({ ...prev, [objId]: false }));
            return;
        }

        //if app is already opened
        if (appStack.current.includes(objId)) focus(objId);
        else {
            let frequentApps: { id: string; frequency: number }[] = localStorage.getItem('frequentApps') ? JSON.parse(localStorage.getItem('frequentApps')!) : [];
            const currentApp = frequentApps.find((app) => app.id === objId);
            if (currentApp) {
                frequentApps.forEach((app) => {
                    if (app.id === currentApp.id) {
                        app.frequency += 1; // increase the frequency if app is found
                    }
                });
            } else {
                frequentApps.push({ id: objId, frequency: 1 }); // new app opened
            }

            frequentApps.sort((a, b) => {
                if (a.frequency < b.frequency) {
                    return 1;
                }
                if (a.frequency > b.frequency) {
                    return -1;
                }
                return 0; // sort according to decreasing frequencies
            });

            localStorage.setItem("frequentApps", JSON.stringify(frequentApps));

            setTimeout(() => {
                setFavouriteApps(prev => ({ ...prev, [objId]: true })); // adds opened app to sideBar
                setClosedWindows(prev => ({ ...prev, [objId]: false })); // openes app's window
                setAllAppsView(false);
                focus(objId);
                appStack.current.push(objId);
            }, 200);
        }
    }

    const closeApp = (objId: string) => {

        // remove app from the app stack
        appStack.current.splice(appStack.current.indexOf(objId), 1);

        // point the URL at the next window on top, or back to the bare desktop
        syncUrl(appStack.current[appStack.current.length - 1] ?? null);

        giveFocusToLastApp();

        hideSideBar(null, false);

        // close window
        setClosedWindows(prev => ({ ...prev, [objId]: true }));
        setFavouriteApps(prev => ({
            ...prev,
            // if user default app is not favourite, remove from sidebar
            [objId]: initFavourite.current[objId] === false ? false : prev[objId]
        }));
    }

    // Open the app referenced by the URL (`/ubuntu/:appId`) once on load.
    const openAppRef = useRef<(id: string) => void>(openApp);
    openAppRef.current = openApp;

    // Cross-app open requests (e.g. Home → Projects). Watch the store's
    // openIntent and route it through openApp so the target window is
    // focused/mounted. The intent itself stays in the store for the target
    // app to read args from — the target clears it once consumed.
    const openIntent = useStore(s => s.openIntent);
    useEffect(() => {
        if (!openIntent) return;
        openAppRef.current(openIntent.appId);
    }, [openIntent]);

    const openDeepLinkedApp = () => {
        if (!initialApp) return;
        const exists = apps.find(app => app.id === initialApp && !app.disabled);
        if (!exists) {
            navigate(UBUNTU_ROUTES.ERROR, { replace: true });
            return;
        }
        // Wait for fetchAppsData's state and (on first visit) the boot screen.
        setTimeout(() => openAppRef.current(initialApp), 400);
    }

    const checkContextMenu = (e: MouseEvent) => {
        e.preventDefault();
        hideAllContextMenu();
        switch ((e.target as HTMLElement).dataset.context) {
            case "desktop-area":
                ReactGA.event({
                    category: `Context Menu`,
                    action: `Opened Desktop Context Menu`
                });
                showContextMenu(e, "desktop");
                break;
            default:
                ReactGA.event({
                    category: `Context Menu`,
                    action: `Opened Default Context Menu`
                });
                showContextMenu(e, "default");
        }
    }

    const getMenuPosition = (e: MouseEvent) => {
        var posx = 0;
        var posy = 0;

        if (!e) return { posx: 0, posy: 0 };

        if (e.pageX || e.pageY) {
            posx = e.pageX;
            posy = e.pageY;
        } else if (e.clientX || e.clientY) {
            posx = e.clientX + document.body.scrollLeft +
                document.documentElement.scrollLeft;
            posy = e.clientY + document.body.scrollTop +
                document.documentElement.scrollTop;
        }
        return {
            posx, posy
        }
    }

    const showContextMenu = (e: MouseEvent, menuName: string) => {
        let { posx, posy } = getMenuPosition(e);
        const contextMenu = document.getElementById(`${menuName}-menu`);

        if (contextMenu) {
            if (posx + $(contextMenu).width()! > window.innerWidth) posx -= $(contextMenu).width()!;
            if (posy + $(contextMenu).height()! > window.innerHeight) posy -= $(contextMenu).height()!;

            contextMenu.style.left = posx.toString() + "px";
            contextMenu.style.top = posy.toString() + "px";
        }

        setContextMenus(prev => ({ ...prev, [menuName]: true }));
    }

    const hideAllContextMenu = () => {
        setContextMenus(prev => {
            const next = { ...prev };
            Object.keys(next).forEach(key => {
                next[key] = false;
            });
            return next;
        });
    }

    // Guards against React 18 StrictMode's dev-only double-invoke of mount
    // effects: checkForNewFolders pushes into the shared `apps` array (not
    // idempotent) and the open-settings listener below has no matching
    // cleanup, so running this body twice would duplicate both.
    const hasMounted = useRef(false);
    useEffect(() => {
        if (hasMounted.current) return;
        hasMounted.current = true;

        // google analytics
        ReactGA.send({ hitType: "pageview", page: "/desktop", title: "Custom Title" });

        fetchAppsData();

        document.addEventListener('contextmenu', checkContextMenu);
        // on click, anywhere, hide all menus
        document.addEventListener('click', hideAllContextMenu);

        document.getElementById("open-settings")?.addEventListener("click", () => {
            openAppRef.current("settings");
        });

        checkForNewFolders();
        openDeepLinkedApp();

        return () => {
            document.removeEventListener("contextmenu", checkContextMenu);
            document.removeEventListener("click", hideAllContextMenu);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const renderDesktopApps = () => {
        if (Object.keys(closedWindows).length === 0) return;
        const appsJsx: React.ReactNode[] = [];
        apps.forEach((app, index) => {
            if (desktopApps.includes(app.id)) {

                const props = {
                    name: appTitle(app),
                    id: app.id,
                    icon: app.icon,
                    openApp: openApp,
                    isExternalApp: app.isExternalApp,
                    url: app.url
                }

                appsJsx.push(
                    <UbuntuApp key={index} {...props} />
                );
            }
        });
        // Ubuntu-style desktop grid: icons stack top-to-bottom on the left
        // (clearing the dock), wrapping into new columns when a column fills.
        return (
            <div className="absolute top-8 bottom-16 left-14 z-10 flex flex-col flex-wrap content-start items-start gap-y-1 pointer-events-none">
                {appsJsx}
            </div>
        );
    }

    const renderWindows = () => {
        const windowsJsx: React.ReactNode[] = [];
        apps.forEach((app, index) => {
            if (closedWindows[app.id] === false) {

                const props = {
                    title: appTitle(app),
                    id: app.id,
                    screen: app.screen,
                    addFolder: addToDesktop,
                    closed: closeApp,
                    openApp: openApp,
                    focus: focus,
                    isFocused: focusedWindows[app.id],
                    hideSideBar: hideSideBar,
                    hasMinimised: hasMinimised,
                    minimized: minimizedWindows[app.id],
                    changeBackgroundImage: changeBackgroundImage,
                    bg_image_name: bg_image_name,
                }

                windowsJsx.push(
                    <Window key={index} {...props} />
                )
            }
        });
        return windowsJsx;
    }

    const addNewFolder = () => { setShowNameBar(true); }

    const addToDesktop = (folder_name: string) => {
        folder_name = folder_name.trim();
        const folder_id = folder_name.replace(/\s+/g, '-').toLowerCase();
        apps.push({
            id: `new-folder-${folder_id}`,
            title: folder_name,
            icon: '/ubuntu/themes/Yaru/system/folder.png',
            disabled: true,
            favourite: false,
            desktop_shortcut: true,
            screen: () => null,
        } as AppConfig);
        const new_folders = JSON.parse(localStorage.getItem('new_folders')!) as { id: string; name: string }[];
        new_folders.push({ id: `new-folder-${folder_id}`, name: folder_name });
        localStorage.setItem("new_folders", JSON.stringify(new_folders));

        setShowNameBar(false);
        updateAppsData();
    }

    const showAllApps = () => { setAllAppsView(prev => !prev) }

    const renderNameBar = () => {
        const addFolder = () => {
            const folder_name = (document.getElementById("folder-name-input") as HTMLInputElement).value;
            addToDesktop(folder_name);
        }

        const removeCard = () => {
            setShowNameBar(false);
        }

        return (
            <div className="absolute rounded-md top-1/2 left-1/2 text-center text-white font-light text-sm bg-ub-cool-grey transform -translate-y-1/2 -translate-x-1/2 sm:w-96 w-3/4 z-50">
                <div className="w-full flex flex-col justify-around items-start pl-6 pb-8 pt-6">
                    <span>New folder name</span>
                    <input className="outline-none mt-5 px-1 w-10/12  context-menu-bg border-2 border-yellow-700 rounded py-0.5" id="folder-name-input" type="text" autoComplete="off" spellCheck="false" autoFocus={true} />
                </div>
                <div className="flex">
                    <div onClick={addFolder} className="w-1/2 px-4 py-2 border border-gray-900 border-opacity-50 border-r-0 hover:bg-ub-warm-grey hover:bg-opacity-10 hover:border-opacity-50">Create</div>
                    <div onClick={removeCard} className="w-1/2 px-4 py-2 border border-gray-900 border-opacity-50 hover:bg-ub-warm-grey hover:bg-opacity-10 hover:border-opacity-50">Cancel</div>
                </div>
            </div>
        );
    }

    return (
        <div className={" h-full w-full bg-transparent relative overflow-hidden overscroll-none window-parent"}>

            {/* Window Area */}
            <div className="absolute h-full w-full bg-transparent" data-context="desktop-area">
                {renderWindows()}
            </div>

            {/* Background Image */}
            <BackgroundImage img={bg_image_name} />

            {/* Ubuntu Side Menu Bar */}
            <SideBar apps={apps}
                hide={sidebarHidden}
                hideSideBar={hideSideBar}
                favourite_apps={favouriteApps}
                showAllApps={showAllApps}
                allAppsView={allAppsView}
                closed_windows={closedWindows}
                focused_windows={focusedWindows}
                isMinimized={minimizedWindows}
                openAppByAppId={openApp} />

            {/* Desktop Apps */}
            {renderDesktopApps()}

            {/* Context Menus */}
            <DesktopMenu active={contextMenus.desktop} openApp={openApp} addNewFolder={addNewFolder} />
            <DefaultMenu active={contextMenus.default} />

            {/* Folder Input Name Bar */}
            {
                (showNameBar
                    ? renderNameBar()
                    : null
                )
            }

            { allAppsView ?
                <AllApplications apps={apps}
                    recentApps={appStack.current}
                    openApp={openApp}
                    closeAllApps={() => setAllAppsView(false)} /> : null}

        </div>
    )
}

export default Desktop
