import { useTranslation } from 'react-i18next';
import flag from '../assets/org-flag.webp';

export default function About() {
  const { t } = useTranslation();
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <div>
          <h2>{t('about.title')}</h2>
          <p className="intro">{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
          <p className="chair"><span>{t('about.chairRole')}</span>{t('about.chairName')}</p>
        </div>
        <img className="about-photo" src={flag} alt={t('gallery.flag')} width="545" height="655" loading="lazy" />
      </div>
      <div className="wrap vm">
        <article>
          <h3>{t('about.visionTitle')}</h3>
          <p>{t('about.vision')}</p>
        </article>
        <article>
          <h3>{t('about.missionTitle')}</h3>
          <p>{t('about.mission')}</p>
        </article>
      </div>
      <div className="wrap principles">
        <h3>{t('about.principlesTitle')}</h3>
        <ul>
          {t('about.principles', { returnObjects: true }).map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
