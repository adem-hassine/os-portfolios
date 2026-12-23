import profile from '../../config/profile';
import { Ico, Stars } from '../../_shared/icons';
import { L } from '../../_shared/l10n';

export function Banner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2a1758] via-[#3b1e6e] to-[#1c1140] px-6 py-6 text-white @md/content:px-8">
      <svg
        className="pointer-events-none absolute right-4 top-4 h-24 w-24 text-white/10"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="80" cy="20" r="6" />
        <circle cx="55" cy="45" r="4" />
        <circle cx="85" cy="55" r="4" />
        <path d="M80 20 55 45M55 45 85 55" />
      </svg>
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <Stars className="h-4 w-4" />
          <div className="mt-2 text-[13px] text-white/75">
            {L('Trusted by over 1000+ clients', 'Approuvé par plus de 1000 clients')}
          </div>
          {profile.location && (
            <div className="mt-6 flex items-center gap-1.5 text-[13px] text-white/70">
              <Ico name="pin" className="h-[14px] w-[14px]" />
              {profile.location}
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-[22px] font-extrabold leading-tight @md/content:text-[26px]">
            {L('Software Enthusiast', 'Passionné de logiciel')}
          </div>
          <a href={`mailto:${profile.email}`} className="text-[13px] text-white/70 hover:text-white">
            {profile.email}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Banner;
