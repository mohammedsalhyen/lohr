import { useTranslation } from 'react-i18next';
import photo from '../assets/seminar-military-justice.webp';
import logo from '../assets/logo.png';

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id="top" className="hero">
      <img className="hero-mark" src={logo} alt="" />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="tagline">{t('brand.tagline')}</p>
          <h1>{t('hero.title')}</h1>
          <p className="lead">{t('hero.lead')}</p>
          <div className="buttons">
            <a className="btn btn-primary" href="#contact">{t('hero.primary')}</a>
            <a className="btn btn-ghost" href="#journey">{t('hero.secondary')}</a>
          </div>
        </div>
        <figure className="hero-photo">
          <img src={photo} alt={t('hero.caption')} width="1080" height="810" />
          <figcaption>{t('hero.caption')}</figcaption>
        </figure>
      </div>
      <dl className="wrap facts">
        {t('hero.facts', { returnObjects: true }).map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      {/* القوس المستوحى من مطبوعات المنظمة */}
      <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C300 130 760 120 1440 0V120H0Z" fill="#1765b0" />
        <path d="M0 62C330 140 800 128 1440 24V120H0Z" fill="#fff" />
        <path d="M0 80C360 148 840 134 1440 50V120H0Z" fill="#0a2a52" />
      </svg>
    </section>
  );
}
