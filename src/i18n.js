import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from './locales/ar.json';
import en from './locales/en.json';

const supported = ['ar', 'en'];

function initialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (supported.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (supported.includes(saved)) return saved;
  } catch { /* التخزين غير متاح */ }
  return 'ar';
}

function applyLanguage(lng) {
  document.documentElement.lang = lng;
  document.documentElement.dir = i18n.dir(lng);
  document.title = i18n.t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'));
}

i18n.on('languageChanged', (lng) => {
  applyLanguage(lng);
  try { localStorage.setItem('lang', lng); } catch { /* تجاهل */ }
  // إبقاء ?lang= متوافقاً مع اللغة المختارة
  const url = new URL(window.location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', lng);
    window.history.replaceState(null, '', url);
  }
});

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, en: { translation: en } },
  lng: initialLanguage(),
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
});

export default i18n;
