import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import hall from '../assets/conference-hall.webp';
import poster from '../assets/poster-reconciliation-2012.webp';
import campaign from '../assets/campaign-torture.webp';
import seminar from '../assets/seminar-military-justice.webp';

const photos = [
  [hall, 'hall'],
  [seminar, 'seminar'],
  [poster, 'poster'],
  [campaign, 'campaign'],
];

export default function Gallery() {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const [active, setActive] = useState(photos[0]);

  const show = (p) => { setActive(p); dialog.current.showModal(); };

  return (
    <section className="section tinted" aria-labelledby="gallery-title">
      <div className="wrap">
        <h2 id="gallery-title">{t('gallery.title')}</h2>
        <div className="gallery">
          {photos.map((p) => (
            <figure key={p[1]}>
              <button type="button" onClick={() => show(p)} aria-label={`${t('gallery.open')}: ${t(`gallery.${p[1]}`)}`}>
                <img src={p[0]} alt="" loading="lazy" />
              </button>
              <figcaption>{t(`gallery.${p[1]}`)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="lightbox" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <button type="button" onClick={() => dialog.current.close()} aria-label={t('nav.close')}><X /></button>
        <img src={active[0]} alt={t(`gallery.${active[1]}`)} />
        <p>{t(`gallery.${active[1]}`)}</p>
      </dialog>
    </section>
  );
}
