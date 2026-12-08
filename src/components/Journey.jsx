import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import poster from '../assets/poster-reconciliation-2012.webp';
import campaign from '../assets/campaign-torture.webp';
import seminar from '../assets/seminar-military-justice.webp';

const media = {
  2012: [poster, 'gallery.poster'],
  2013: [campaign, 'gallery.campaign'],
  2023: [seminar, 'gallery.seminar'],
};
const PLANNED_FROM = 2027;

export default function Journey() {
  const { t, i18n } = useTranslation();
  const data = t('journey.years', { returnObjects: true });
  const years = Object.keys(data).sort();
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const rail = useRef(null);
  const year = years[index];
  const rtl = i18n.dir() === 'rtl';
  const Prev = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  // إبقاء السنة المختارة ظاهرة داخل الشريط دون تحريك الصفحة
  useEffect(() => {
    const r = rail.current.getBoundingClientRect();
    const b = tabs.current[index].getBoundingClientRect();
    rail.current.scrollBy({ left: b.left + b.width / 2 - (r.left + r.width / 2), behavior: 'smooth' });
  }, [index, rtl]);

  const onKey = (e) => {
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    let next = index;
    if (e.key === forward) next = Math.min(index + 1, years.length - 1);
    else if (e.key === back) next = Math.max(index - 1, 0);
    else return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next].focus({ preventScroll: true });
  };

  return (
    <section id="journey" className="journey section">
      <div className="wrap">
        <h2>{t('journey.title')}</h2>
        <p className="intro">{t('journey.lead')}</p>
        <div className="rail" role="tablist" ref={rail} onKeyDown={onKey}>
          {years.map((y, i) => (
            <button key={y} type="button" role="tab" id={`tab-${y}`} aria-controls="year-panel"
              aria-selected={i === index} tabIndex={i === index ? 0 : -1}
              className={[i <= index && 'passed', Number(y) >= PLANNED_FROM && 'planned'].filter(Boolean).join(' ')}
              ref={(el) => (tabs.current[i] = el)} onClick={() => setIndex(i)}>
              {y}
            </button>
          ))}
        </div>
        <div className="panel" role="tabpanel" id="year-panel" aria-labelledby={`tab-${year}`}>
          <div className="panel-year">
            <span>{year}</span>
            {Number(year) >= PLANNED_FROM && <em>{t('journey.planned')}</em>}
          </div>
          <div className="panel-body" key={year}>
            {data[year].map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          {media[year] && <img key={year} src={media[year][0]} alt={t(media[year][1])} />}
        </div>
        <div className="arrows">
          <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label={t('journey.prev')}><Prev /></button>
          <button type="button" onClick={() => setIndex(index + 1)} disabled={index === years.length - 1} aria-label={t('journey.next')}><Next /></button>
        </div>
      </div>
    </section>
  );
}
