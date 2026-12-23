import React, { useState, useEffect } from 'react';
import SmallArrow from './small_arrow';
import { t } from '@/shared/apps/config/i18n';
import { useTheme } from '@/providers/ThemeProvider';

interface SliderProps {
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	className: string;
	name: string;
	value: number;
}

function Slider({ onChange, className, name, value }: SliderProps) {
	return (
		<input
			type="range"
			onChange={onChange}
			className={className}
			name={name}
			min="0"
			max="100"
			value={value}
			step="1"
		/>
	);
}

interface StatusCardProps {
	visible: boolean;
	lockScreen: () => void;
	shutDown: () => void;
}

export function StatusCard({ visible, lockScreen, shutDown }: StatusCardProps) {
	const [soundLevel, setSoundLevel] = useState<number>(75);
	const [brightnessLevel, setBrightnessLevel] = useState<number>(100);
	const { resolvedTheme, toggleTheme } = useTheme();

	// Opening/closing is owned by the navbar via a click-away backdrop, so no
	// component-local outside-click listener is needed here.

	useEffect(() => {
		const storedSound = Number(localStorage.getItem('sound-level') ?? 75);
		const storedBrightness = Number(localStorage.getItem('brightness-level') ?? 100);
		setSoundLevel(storedSound);
		setBrightnessLevel(storedBrightness);
		const monitor = document.getElementById('monitor-screen');
		if (monitor) monitor.style.filter = `brightness(${3 / 400 * storedBrightness + 0.25})`;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleBrightness = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = Number(e.target.value);
		setBrightnessLevel(val);
		localStorage.setItem('brightness-level', String(val));
		const monitor = document.getElementById('monitor-screen');
		if (monitor) monitor.style.filter = `brightness(${3 / 400 * val + 0.25})`;
	};

	const handleSound = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = Number(e.target.value);
		setSoundLevel(val);
		localStorage.setItem('sound-level', String(val));
	};

	return (
		<div
			className={
				'absolute z-50 bg-ubuntu-dropdown rounded-md py-4 top-9 right-3 shadow border-black border border-opacity-20 status-card' +
				(visible ? ' visible animateShow' : ' invisible')
			}
		>
			{' '}
			{/* Status Card */}
			<div className="absolute w-0 h-0 -top-1 right-6 top-arrow-up" />
			<div className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20">
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/audio-headphones-symbolic.svg" alt="ubuntu headphone" />
				</div>
				<Slider
					onChange={handleSound}
					className="ubuntu-slider w-2/3"
					value={soundLevel}
					name="headphone_range"
				/>
			</div>
			<div className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20">
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/display-brightness-symbolic.svg" alt="ubuntu brightness" />
				</div>
				<Slider
					onChange={handleBrightness}
					className="ubuntu-slider w-2/3"
					name="brightness_range"
					value={brightnessLevel}
				/>
			</div>
			<div
				onClick={toggleTheme}
				className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20 cursor-pointer"
			>
				<div className="w-8 flex justify-center">
					<span className="text-sm">{resolvedTheme === 'dark' ? '🌙' : '☀️'}</span>
				</div>
				<div className="w-2/3 flex items-center justify-between text-ubuntu-chrome-text">
					<span>{resolvedTheme === 'dark' ? t('status.darkMode') : t('status.lightMode')}</span>
					<SmallArrow angle="right" />
				</div>
			</div>
			<div className="w-64 flex content-center justify-center">
				<div className="w-2/4 border-ubuntu-chrome-border border-b my-2 border-solid" />
			</div>
			<div className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20">
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/network-wireless-signal-good-symbolic.svg" alt="ubuntu wifi" />
				</div>
				<div className="w-2/3 flex items-center justify-between text-gray-400">
					<span>OnePlus 8 Pro</span>
					<SmallArrow angle="right" />
				</div>
			</div>
			<div className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20">
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/bluetooth-symbolic.svg" alt="ubuntu bluetooth" />
				</div>
				<div className="w-2/3 flex items-center justify-between text-gray-400">
					<span>Off</span>
					<SmallArrow angle="right" />
				</div>
			</div>
			<div className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20">
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/battery-good-symbolic.svg" alt="ubuntu battery" />
				</div>
				<div className="w-2/3 flex items-center justify-between text-gray-400">
					<span>2:40 Remaining (75%)</span>
					<SmallArrow angle="right" />
				</div>
			</div>
			<div className="w-64 flex content-center justify-center">
				<div className="w-2/4 border-ubuntu-chrome-border border-b my-2 border-solid" />
			</div>
			<div
				id="open-settings"
				className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20"
			>
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/emblem-system-symbolic.svg" alt="ubuntu settings" />
				</div>
				<div className="w-2/3 flex items-center justify-between">
					<span>{t('status.settings')}</span>
				</div>
			</div>
			<div
				onClick={lockScreen}
				className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20"
			>
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/changes-prevent-symbolic.svg" alt="ubuntu lock" />
				</div>
				<div className="w-2/3 flex items-center justify-between">
					<span>{t('status.lock')}</span>
				</div>
			</div>
			<div
				onClick={shutDown}
				className="w-64 py-1.5 flex items-center justify-center bg-ubuntu-dropdown hover:bg-ub-warm-grey hover:bg-opacity-20"
			>
				<div className="w-8">
					<img className="ubuntu-chrome-icon" width="16px" height="16px" src="/ubuntu/themes/Yaru/status/system-shutdown-symbolic.svg" alt="ubuntu power" />
				</div>
				<div className="w-2/3 flex items-center justify-between">
					<span>{t('status.power')}</span>
					<SmallArrow angle="right" />
				</div>
			</div>
		</div>
	);
}

export default StatusCard;
