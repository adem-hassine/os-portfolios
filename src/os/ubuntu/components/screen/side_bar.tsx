import React, { useState } from 'react'
import SideBarApp from '../base/side_bar_app';
import { appTitle } from '@/shared/apps/config/i18n';
import type { AppConfig } from '../../apps.config';

interface SideBarProps {
    apps: AppConfig[];
    hide: boolean;
    hideSideBar: (id: string | null, hide: boolean) => void;
    favourite_apps: Record<string, boolean>;
    showAllApps: () => void;
    allAppsView: boolean;
    closed_windows: Record<string, boolean>;
    focused_windows: Record<string, boolean>;
    isMinimized: Record<string, boolean>;
    openAppByAppId: (id: string) => void;
}

const renderApps = (props: SideBarProps) => {
    const sideBarAppsJsx: React.ReactNode[] = [];
    props.apps.forEach((app, index) => {
        if (props.favourite_apps[app.id] === false) return;
        sideBarAppsJsx.push(
            <SideBarApp key={index} id={app.id} title={appTitle(app)} icon={app.icon} isClose={props.closed_windows} isFocus={props.focused_windows} openApp={props.openAppByAppId} isMinimized={props.isMinimized} />
        );
    });
    return sideBarAppsJsx;
}

export default function SideBar(props: SideBarProps) {

    function showSideBar() {
        props.hideSideBar(null, false);
    }

    function hideSideBar() {
        setTimeout(() => {
            props.hideSideBar(null, true);
        }, 2000);
    }

    return (
        <>
            <div className={(props.hide ? " -translate-x-full " : "") + " absolute transform duration-300 select-none z-40 left-0 top-0 h-full pt-7 w-auto flex flex-col justify-start items-center border-black border-opacity-60 bg-ubuntu-dock"}>
                {
                    (
                        Object.keys(props.closed_windows).length !== 0
                            ? renderApps(props)
                            : null
                    )
                }
                <AllApps showApps={props.showAllApps} />
            </div>
            <div onMouseEnter={showSideBar} onMouseLeave={hideSideBar} className={"w-1 h-full absolute top-0 left-0 bg-transparent z-50"}></div>
        </>
    )
}

interface AllAppsProps {
    showApps: () => void;
}

export function AllApps({ showApps }: AllAppsProps) {

    const [title, setTitle] = useState(false);

    return (
        <div
            className={`w-10 h-10 rounded m-1 hover:bg-white hover:bg-opacity-10 flex items-center justify-center`}
            style={{ marginTop: 'auto' }}
            onMouseEnter={() => {
                setTitle(true);
            }}
            onMouseLeave={() => {
                setTitle(false);
            }}
            onClick={showApps}
        >
            <div className="relative">
                <img width="28px" height="28px" className="w-7" src="/ubuntu/themes/Yaru/system/view-app-grid-symbolic.svg" alt="Ubuntu view app" />
                <div
                    className={
                        (title ? " visible " : " invisible ") +
                        " w-max py-0.5 px-1.5 absolute top-1 left-full ml-5 text-sm bg-ub-grey bg-opacity-70 border-gray-400 border border-opacity-40 rounded-md"
                    }
                    style={{ color: '#666666' }}
                >
                    Show Applications
                </div>
            </div>
        </div>
    );
}