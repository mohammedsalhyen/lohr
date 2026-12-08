import { useTranslation } from 'react-i18next';

export default function Initiatives() {
  const { t } = useTranslation();
  return (
    <section id="initiatives" className="section">
      <div className="wrap">
        <h2>{t('initiatives.title')}</h2>
        <div className="init-list">
          {t('initiatives.items', { returnObjects: true }).map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <aside className="naqesh">
          <h3>{t('initiatives.naqeshTitle')}</h3>
          <p>{t('initiatives.naqeshText')}</p>
        </aside>
      </div>
    </section>
  );
}
