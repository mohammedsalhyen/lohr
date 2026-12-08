import { useTranslation } from 'react-i18next';
import { CalendarDays, Check, Plus } from 'lucide-react';
import { site } from '../data/site';

// عدد الأيام المتبقية حسب توقيت ليبيا
function daysUntil(date) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Tripoli' }).format(new Date());
  return Math.round((Date.parse(date) - Date.parse(today)) / 86400000);
}

export default function Event() {
  const { t } = useTranslation();
  const days = daysUntil(site.eventDate);
  const when = days === 0 ? t('event.today') : days === 1 ? t('event.tomorrow')
    : days > 1 ? t('event.inDays', { count: days }) : null;

  return (
    <section className="event" aria-labelledby="event-title">
      <div className="wrap event-grid">
        <div>
          <p className="event-kind">{t(days >= 0 ? 'event.upcoming' : 'event.past')}</p>
          <h2 id="event-title">{t('event.title')}</h2>
          <p className="event-sub">{t('event.subtitle')}</p>
          <p className="event-date">
            <CalendarDays aria-hidden="true" />
            <time dateTime={site.eventDate}>{t('event.date')}</time>
            {when && <strong>{when}</strong>}
          </p>
          <p>{t('event.background')}</p>
          <p className="event-motto">{t('event.motto')}</p>
          <p className="event-by">{t('event.organizer')}<br />{t('event.sponsor')}</p>
        </div>
        <div>
          <h3>{t('event.axesTitle')}</h3>
          {t('event.axes', { returnObjects: true }).map((a, i) => (
            <details key={i} name="axes" open={i === 0}>
              <summary>{a.title}<Plus size={18} aria-hidden="true" /></summary>
              <p>{a.text}</p>
            </details>
          ))}
          <h3 className="outcomes-title">{t('event.outcomesTitle')}</h3>
          <ul className="checks">
            {t('event.outcomes', { returnObjects: true }).map((o) => (
              <li key={o}><Check size={18} aria-hidden="true" />{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
