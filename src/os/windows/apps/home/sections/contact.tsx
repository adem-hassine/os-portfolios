import { links } from '@/config';
import { CONTACT_ART, CONTACT_METHODS, type ContactMethod } from '@/os/windows/config/home';
import { t } from '@/os/windows/config/i18n';
import profile from '@/os/windows/config/profile';

/** The value a card shows, and where clicking it goes (`null` = not a link). */
interface Resolved {
  value: string;
  href: string | null;
}

/**
 * Turn a profile/social entry into the card's display text and target. Links
 * are shown the way the design does — host and path, without the scheme or a
 * trailing slash — while the anchor keeps the full URL.
 */
function resolve(method: ContactMethod): Resolved | null {
  if (method.source === 'email') {
    const email = profile.email as string;
    return email ? { value: email, href: `mailto:${email}` } : null;
  }

  if (method.source === 'location') {
    const location = profile.location as string;
    return location ? { value: location, href: null } : null;
  }

  const url = (links.socialLinks as Record<string, string | undefined>)[method.source];
  if (!url) return null;
  return { value: url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: url };
}

/** One card of the grid: tinted glyph tile, small label, then the value. */
function MethodCard({ method }: { method: ContactMethod }) {
  const resolved = resolve(method);
  if (!resolved) return null;

  const body = (
    <>
      <span
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
        style={{
          backgroundImage: `linear-gradient(to bottom right, ${method.tint.from}, ${method.tint.to})`,
          boxShadow: `inset 0 0 0 1px ${method.tint.ring}`,
        }}
        aria-hidden
      >
        <img src={method.icon} alt="" className="h-6 w-6 object-contain" />
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] text-slate-600 dark:text-slate-300">{t(method.labelKey)}</span>
        <span className="block truncate text-[15px] font-semibold text-slate-900 dark:text-white">{resolved.value}</span>
      </span>
    </>
  );

  const shell = 'flex items-center gap-4 rounded-2xl border border-black/[0.06] bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]';

  // Only the linkable methods become anchors; Location is plain text so it
  // doesn't advertise an interaction it can't honour.
  if (!resolved.href) return <div className={shell}>{body}</div>;

  return (
    <a
      href={resolved.href}
      target={method.source === 'email' ? undefined : '_blank'}
      rel="noopener noreferrer"
      className={`${shell} transition-colors hover:bg-white/75 dark:hover:bg-white/[0.08]`}
    >
      {body}
    </a>
  );
}

/**
 * The Contact section: the "Get In Touch" header with its illustration, the
 * grid of contact methods, and the availability banner.
 */
export function Contact() {
  return (
    <section className="@container/contact mx-auto flex w-full max-w-[860px] flex-col gap-6 px-5 py-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-4">
          <h1 className="text-[38px] font-bold leading-none text-slate-900 dark:text-white">
            {t('contact.title')} <span className="text-[#0079ff] dark:text-[#3d9bff]">{t('contact.titleAccent')}</span>
          </h1>
          <p className="max-w-[440px] text-[15px] text-slate-600 dark:text-slate-300">{t('contact.intro')}</p>
        </div>

        <img
          src={CONTACT_ART.hero}
          alt=""
          aria-hidden
          decoding="async"
          className="hidden h-auto w-[260px] shrink-0 object-contain @2xl/contact:block"
        />
      </header>

      <div className="grid grid-cols-1 gap-4 @xl/contact:grid-cols-2">
        {CONTACT_METHODS.map(method => (
          <MethodCard key={method.id} method={method} />
        ))}
      </div>

      {/*
        The banner's artwork is a decorative background rather than an <img>:
        it bleeds off the right edge at every window width, which a contained
        image can't do.
      */}
      <div
        className="relative overflow-hidden rounded-2xl bg-[#0b1220] bg-cover bg-right bg-no-repeat p-6"
        style={{ backgroundImage: `url(${CONTACT_ART.availability})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/85 to-transparent" aria-hidden />
        <div className="relative flex max-w-[460px] flex-col gap-1.5">
          <p className="text-[13px] text-slate-300">{t('contact.availableBadge')}</p>
          <h2 className="text-[22px] font-semibold text-white">{t('contact.availableTitle')}</h2>
          <p className="text-[13px] text-slate-300">{t('contact.availableBody')}</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
