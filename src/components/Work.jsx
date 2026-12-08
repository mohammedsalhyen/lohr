import { useTranslation } from 'react-i18next';
import { Eye, Users, Lock, GraduationCap, Handshake, ShieldCheck, Scale } from 'lucide-react';

const icons = [Eye, Users, Lock, GraduationCap, Handshake, ShieldCheck, Scale];

export default function Work() {
  const { t } = useTranslation();
  return (
    <section id="work" className="section tinted">
      <div className="wrap work-grid">
        <div>
          <h2>{t('work.title')}</h2>
          <p className="intro">{t('work.lead')}</p>
          <ul className="areas">
            {t('work.areas', { returnObjects: true }).map((a, i) => {
              const Icon = icons[i];
              return <li key={a}><Icon aria-hidden="true" />{a}</li>;
            })}
          </ul>
        </div>
        <div className="how">
          <h3>{t('work.howTitle')}</h3>
          <p>{t('work.howLead')}</p>
          <ol>
            {t('work.steps', { returnObjects: true }).map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
