import { buildContactLinks } from '../lib/contacts.js';
import { trackGoal } from '../lib/analytics.js';
import { useContent } from '../content/ContentProvider.jsx';

export function ConsultationLinks({ iconTitle, compact = false, includeViewing = false, topic, whatsappTopic, primaryLabel, primaryOnly = false }) {
  const { bundle } = useContent();
  const contacts = bundle?.contacts ?? {};
  const links = buildContactLinks(contacts, iconTitle, topic);
  const whatsappHref = whatsappTopic ? buildContactLinks(contacts, iconTitle, whatsappTopic).whatsapp : links.whatsapp;
  const viewing = includeViewing ? buildContactLinks(contacts, iconTitle, 'viewing') : null;

  if (!links.whatsapp && !links.phone && !links.email) return null;

  return (
    <div className={`consultation-links${compact ? ' consultation-links--compact' : ''}`}>
      {links.whatsapp ? (
        <a className={topic === 'commission' ? 'button button--quiet' : 'button button--primary'} href={whatsappHref} target="_blank" rel="noreferrer" onClick={() => {
          if (topic === 'murals') trackGoal('murals_consultation');
          trackGoal('contact_whatsapp');
        }}>
          {primaryLabel || (topic === 'murals' ? 'Получить предварительную консультацию' : iconTitle ? 'Получить консультацию об иконе' : 'Написать в WhatsApp')}
        </a>
      ) : null}
      {!primaryOnly && viewing?.whatsapp ? (
        <a className="button button--quiet" href={viewing.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackGoal('contact_whatsapp')}>
          Назначить личный просмотр
        </a>
      ) : null}
      {!primaryOnly && links.phone ? <a className="consultation-links__secondary" href={links.phone} onClick={() => trackGoal('contact_phone')}>Позвонить: {contacts.phone}</a> : null}
      {!primaryOnly && links.email ? <a className="consultation-links__secondary" href={links.email} onClick={() => trackGoal('contact_email')}>Написать: {contacts.email}</a> : null}
    </div>
  );
}
