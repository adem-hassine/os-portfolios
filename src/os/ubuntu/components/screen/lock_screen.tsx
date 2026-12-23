import { useEffect, useState } from 'react';
import { useTheme } from '@/providers/ThemeProvider';
import { ProfileImage } from '@/assets/images';
import { getLang, t } from '@/shared/apps/config/i18n';
import wallpapers from '../../config/wallpapers';

interface LockScreenProps {
    isLocked: boolean;
    bgImgName: string;
    unLockScreen: () => void;
}

export default function LockScreen({ isLocked, bgImgName, unLockScreen }: LockScreenProps) {
    const { resolvedTheme } = useTheme();
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');
    const [typedPassword, setTypedPassword] = useState('');

    if (isLocked) {
        window.addEventListener('click', unLockScreen);
        window.addEventListener('keypress', unLockScreen);
    }

    // Animated placeholder dots, mirroring the reference greeter.
    useEffect(() => {
        if (!isLocked) {
            setTypedPassword('');
            return;
        }
        const fakePassword = '123456';
        let i = 0;
        setTypedPassword('');
        const interval = setInterval(() => {
            if (i < fakePassword.length) {
                setTypedPassword(prev => prev + fakePassword.charAt(i));
                i++;
            } else {
                clearInterval(interval);
            }
        }, 300);
        return () => clearInterval(interval);
    }, [isLocked]);

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const locale = getLang() === 'fr' ? 'fr-FR' : 'en-US';
            // Reference design: "Saturday, 23 August" — weekday + day + long month, no year.
            setDate(
                now.toLocaleDateString([locale], {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                }),
            );
            // Reference design: 24-hour "12:36" — no AM/PM suffix.
            setTime(
                now.toLocaleTimeString([locale], {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }),
            );
        };

        updateDateTime();
        const interval = setInterval(updateDateTime, 1000 * 30);
        return () => clearInterval(interval);
    }, []);

    const wallpaper = wallpapers.find(w => w.name === bgImgName) ?? wallpapers[0];
    const bgUrl = resolvedTheme === 'dark' ? wallpaper.dark : wallpaper.light;

    return (
        <div
            id="ubuntu-lock-screen"
            style={{
                zIndex: '100',
                fontFamily: "'ClashDisplay', sans-serif",
                backgroundImage: `url(${bgUrl})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
            }}
            className={
                (isLocked ? ' visible translate-y-0 ' : ' invisible -translate-y-full ') +
                ' absolute outline-none transform duration-500 select-none top-0 right-0 overflow-hidden m-0 p-0 h-screen w-screen font-clash text-white'
            }
        >
            {/* Dark scrim so the clock and password field stay legible over the wallpaper */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/40" />

            <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[8vh] pb-[6vh]">
                <div className="flex flex-col items-center">
                    {/* Figma: Clash Display, 600, 32px, line-height 100%, color #FFFFFFB2 (70%) */}
                    <div className="text-center text-[24px] md:text-[32px] font-semibold leading-none tracking-normal text-white/70">
                        {date}
                    </div>
                    {/* Figma: Clash Display, 600, 120px, line-height 100%, color #FFFFFF */}
                    <div className="mt-2 text-center text-[64px] md:text-[120px] font-semibold leading-none tracking-normal text-white">
                        {time}
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <img
                        src={ProfileImage}
                        alt="profile"
                        className="mb-3 h-[52px] w-[52px] rounded-full object-cover ring-2 ring-white/70"
                        width={52}
                        height={52}
                        loading="lazy"
                        decoding="async"
                    />

                    <div className="flex h-[46px] w-[260px] items-center rounded-full bg-white/15 pl-6 pr-[6px] text-[36px] leading-none text-white backdrop-blur-sm">
                        <span className="flex items-center gap-[6px]">
                            {typedPassword.split('').map((_, i) => (
                                <span key={i} className="inline-block h-2 w-2 rounded-full bg-white" />
                            ))}
                        </span>

                        <span
                            aria-hidden="true"
                            className="pointer-events-none ml-auto flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-white/40 text-white"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                            >
                                <polyline points="9 6 15 12 9 18" />
                            </svg>
                        </span>
                    </div>

                    <p className="pt-3 text-center text-[14px] font-medium text-white/85">{t('lock.unlock')}</p>
                </div>
            </div>
        </div>
    );
}
