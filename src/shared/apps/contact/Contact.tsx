import { useCallback } from 'react';
import { useStore } from '@/stores';
import { AppShell } from '../_shared/AppShell';
import { L } from '../_shared/l10n';
import { CONTACT_ROWS } from './data';
import { ContactRow } from './ContactRow';

const APP_ID = 'contact';

export function Contact() {
  const requestOpenApp = useStore(s => s.requestOpenApp);

  // The sidebar's items all belong to other windows — Contact has no in-page
  // navigation of its own, so every click routes through the app-open intent.
  const goTo = useCallback(
    (id: string) => requestOpenApp(id === 'projects' ? 'projects' : 'about-me'),
    [requestOpenApp],
  );

  return (
    <AppShell appId={APP_ID} onNavigate={goTo}>
      <div className="mx-auto max-w-2xl px-6 py-8 @md/content:px-10">
        <h1 className="text-[28px] font-extrabold tracking-tight text-gray-900">
          {L('Get in Touch', 'Contactez-moi')}
        </h1>
        <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-gray-500">
          {L(
            "I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.",
            "Je suis toujours ouvert à discuter de nouveaux projets, d'idées créatives ou d'opportunités de faire partie de vos visions.",
          )}
        </p>

        <div className="mt-8 divide-y divide-gray-100">
          {CONTACT_ROWS.map((row, i) => (
            <ContactRow key={i} row={row} />
          ))}
        </div>

        <p className="mt-6 text-[12.5px] text-gray-400">
          {L(
            'Response time is usually within 24 hours.',
            'Le délai de réponse est généralement de 24 heures.',
          )}
        </p>
      </div>
    </AppShell>
  );
}

export default Contact;
