import type { Bilingual } from '@/shared/apps/config/i18n';



export type NotificationIcon = 'alarm' | 'mail';

export interface UbuntuNotification {
	id: number;
	icon: NotificationIcon;
	title: Bilingual;
	body: Bilingual;
}

export interface WorldClock {
	city: Bilingual;
	tz: string;
}

export const SEED_NOTIFICATIONS: UbuntuNotification[] = [
	{
		id: 1,
		icon: 'alarm',
		title: { en: 'Reminder', fr: 'Rappel' },
		body: {
			en: '12:30 — Review the new project proposal.',
			fr: '12:30 — Relire la nouvelle proposition de projet.',
		},
	},
	{
		id: 2,
		icon: 'mail',
		title: { en: 'From a client', fr: "D'un client" },
		body: {
			en: 'Loved the last delivery — let’s talk about the next phase soon.',
			fr: 'La dernière livraison est superbe — parlons vite de la prochaine étape.',
		},
	},
];

export const WORLD_CLOCKS: WorldClock[] = [
	{ city: { en: 'San Francisco', fr: 'San Francisco' }, tz: 'America/Los_Angeles' },
	{ city: { en: 'Tokyo', fr: 'Tokyo' }, tz: 'Asia/Tokyo' },
];
