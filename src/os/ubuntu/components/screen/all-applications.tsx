import React, { useState, useEffect } from 'react';
import UbuntuApp from '../base/ubuntu_app';
import { t, appTitle } from '@/shared/apps/config/i18n';
import type { AppConfig } from '../../apps.config';

interface AllApplicationsProps {
    apps: AppConfig[];
    recentApps: string[];
    openApp: (id: string) => void;
    closeAllApps: () => void;
}

export function AllApplications({ apps: appsProp, openApp, closeAllApps }: AllApplicationsProps) {
    const [query, setQuery] = useState("");
    const [apps, setApps] = useState<AppConfig[]>([]);

    useEffect(() => {
        setApps(appsProp.filter((app) => !app.hidden));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        setApps(
            e.target.value === "" || e.target.value === null
                ? appsProp.filter((app) => !app.hidden)
                : appsProp.filter((app) => !app.hidden && app.title.toLowerCase().includes(e.target.value.toLowerCase()))
        );
    }

    const renderApps = () => {
        return apps.map((app, index) => {
            const props = {
                name: appTitle(app),
                id: app.id,
                icon: app.icon,
                bgColor: app.bgColor,
                isExternalApp: app.isExternalApp,
                url: app.url,
                openApp: openApp,
                openOnClick: true
            }

            return <UbuntuApp key={index} {...props} />
        });
    }

    return (
        <div
            className={"absolute h-full top-7 w-full z-20 pl-12 justify-center md:pl-20 border-black border-opacity-60 bg-black bg-opacity-70"}
            onClick={closeAllApps}
        >
            <div className={"flex md:pr-20 pt-5 align-center justify-center"} onClick={(e) => e.stopPropagation()}>
                <div className={"flex w-2/3 h-full items-center pl-3 pr-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl overflow-hidden md:w-1/3"}>
                    <img className={"w-5 h-5 opacity-60 invert"} alt="search icon" src={'/ubuntu/images/logos/search.png'} />
                    <input className={"w-3/4 p-1.5 bg-transparent text-white placeholder-white/50 focus:outline-none"}
                        placeholder={t('apps.search')}
                        value={query}
                        onChange={handleChange} />
                </div>
            </div>
            <div className={"grid md:grid-cols-6 md:grid-rows-3 grid-cols-3 grid-rows-6 md:gap-4 gap-1 md:px-20 px-5 pt-10 justify-center"}>
                {renderApps()}
            </div>
        </div>
    )
}

export default AllApplications;
