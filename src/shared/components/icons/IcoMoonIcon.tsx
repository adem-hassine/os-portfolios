import type { ComponentType, SVGProps } from 'react';
// @ts-expect-error Generated IcoMoon JSX has no TypeScript declarations.
import * as GeneratedIcons from '@/assets/fonts/icomoon/React/icons.jsx';

type GeneratedIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type IcoMoonIconName =
  | 'about'
  | 'apple'
  | 'arrow'
  | 'arrow-circle'
  | 'backwardfill'
  | 'badge'
  | 'batterie'
  | 'chevron-left'
  | 'chevron-right'
  | 'close'
  | 'facebook'
  | 'faq'
  | 'fingerprint'
  | 'github'
  | 'inst'
  | 'linkedin'
  | 'loopp'
  | 'mail'
  | 'menu'
  | 'menubar'
  | 'minus'
  | 'next'
  | 'pause'
  | 'play-button'
  | 'plus'
  | 'portfolio2'
  | 'services'
  | 'sound'
  | 'star'
  | 'thumbtack'
  | 'tools'
  | 'twitter'
  | 'up'
  | 'user'
  | 'volume-2'
  | 'whatsapp'
  | 'wifi';

const icons: Record<IcoMoonIconName, GeneratedIcon> = {
  about: GeneratedIcons.About,
  apple: GeneratedIcons.Apple,
  arrow: GeneratedIcons.Arrow,
  'arrow-circle': GeneratedIcons.ArrowCircle,
  backwardfill: GeneratedIcons.Backwardfill,
  badge: GeneratedIcons.Badge,
  batterie: GeneratedIcons.Batterie,
  'chevron-left': GeneratedIcons.ChevronLeft,
  'chevron-right': GeneratedIcons.ChevronRight,
  close: GeneratedIcons.Close,
  facebook: GeneratedIcons.Facebook,
  faq: GeneratedIcons.Faq,
  fingerprint: GeneratedIcons.Fingerprint,
  github: GeneratedIcons.Github,
  inst: GeneratedIcons.Inst,
  linkedin: GeneratedIcons.Linkedin,
  loopp: GeneratedIcons.Loopp,
  mail: GeneratedIcons.Mail,
  menu: GeneratedIcons.Menu,
  menubar: GeneratedIcons.Menubar,
  minus: GeneratedIcons.Minus,
  next: GeneratedIcons.Next,
  pause: GeneratedIcons.Pause,
  'play-button': GeneratedIcons.PlayButton,
  plus: GeneratedIcons.Plus,
  portfolio2: GeneratedIcons.Portfolio2,
  services: GeneratedIcons.Services,
  sound: GeneratedIcons.Sound,
  star: GeneratedIcons.Star,
  thumbtack: GeneratedIcons.Thumbtack,
  tools: GeneratedIcons.Tools,
  twitter: GeneratedIcons.Twitter,
  up: GeneratedIcons.Up,
  user: GeneratedIcons.User,
  'volume-2': GeneratedIcons.Volume_2,
  whatsapp: GeneratedIcons.Whatsapp,
  wifi: GeneratedIcons.Wifi,
};

interface IcoMoonIconProps extends SVGProps<SVGSVGElement> {
  name: IcoMoonIconName;
}

export function IcoMoonIcon({ name, width = '1em', height = '1em', 'aria-hidden': ariaHidden = true, ...props }: IcoMoonIconProps) {
  const Icon = icons[name];

  return <Icon width={width} height={height} aria-hidden={ariaHidden} focusable="false" {...props} />;
}

export function getIcoMoonIconName(iconClass?: string): IcoMoonIconName {
  const name = iconClass?.replace(/^icon-/, '');

  if (name === 'twit') return 'twitter';
  if (name === 'volume-_2') return 'volume-2';
  if (name && name in icons) return name as IcoMoonIconName;

  return 'arrow';
}
