import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Languages } from 'lucide-react';
import logo from '../assets/logo.png';

const links = ['about', 'work', 'journey', 'initiatives', 'contact'];

export default function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const other = i18n.resolvedLanguage === 'ar' ? 'en' : 'ar';

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width="52" height="46" />
          <span>{t('brand.name')}</span>
        </a>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {links.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t(`nav.${id}`)}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="lang" lang={other} onClick={() => i18n.changeLanguage(other)}>
            <Languages size={17} aria-hidden="true" />
            {t('nav.switch')}
          </button>
          <button type="button" className="burger" aria-expanded={open} aria-controls="nav"
            aria-label={t(open ? 'nav.close' : 'nav.menu')} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
