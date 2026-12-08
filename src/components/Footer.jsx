import { useTranslation } from 'react-i18next';
import { site } from '../data/site';
import logo from '../assets/logo.png';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="closing">{t('footer.closing')}</p>
        <div className="footer-row">
          <div className="brand">
            <span className="logo-chip"><img src={logo} alt="" width="44" height="39" /></span>
            <span>{t('brand.name')}</span>
          </div>
          {site.registrationNumber && <p>{t('footer.registration')}: <bdi dir="ltr">{site.registrationNumber}</bdi></p>}
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
          <a href="#top">{t('footer.top')}</a>
        </div>
      </div>
    </footer>
  );
}
