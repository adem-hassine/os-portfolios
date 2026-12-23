import { useState, useEffect } from 'react'
import { getLang } from '@/shared/apps/config/i18n'

interface ClockProps {
    onlyTime?: boolean;
    onlyDay?: boolean;
}

export default function Clock({ onlyTime, onlyDay }: ClockProps) {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const updateTime = setInterval(() => {
            setCurrentTime(new Date());
        }, 10 * 1000);

        return () => clearInterval(updateTime);
    }, []);

    const locale = getLang() === 'fr' ? 'fr-FR' : 'en-US';

    const time = currentTime.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const day = currentTime.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric' });

    let display_time;
    if (onlyTime) display_time = time;
    else if (onlyDay) display_time = day;
    else display_time = `${day} ${time}`;

    return <span>{display_time}</span>;
}
