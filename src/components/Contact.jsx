import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, Globe, MapPin, ExternalLink } from 'lucide-react';
import { site } from '../data/site';

export default function Contact() {
  const { t } = useTranslation();
  const types = t('contact.form.types', { returnObjects: true });
  const [form, setForm] = useState({ name: '', type: 0, message: '' });
  const [error, setError] = useState(false);
  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setError(false); };

  const submit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) return setError(true);
    const subject = `${types[form.type]}${form.name ? ` - ${form.name}` : ''}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(form.message)}`;
  };

  const items = [
    [Mail, 'email', site.email, `mailto:${site.email}`],
    [Phone, 'phone', site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
    [Globe, 'website', site.website, `https://${site.website}`],
    [ExternalLink, 'facebook', site.facebook && 'Facebook', site.facebook],
    [MapPin, 'address', t('contact.addressValue')],
  ].filter((i) => i[2]);

  return (
    <section id="contact" className="section">
      <div className="wrap contact-grid">
        <div>
          <h2>{t('contact.title')}</h2>
          <p className="intro">{t('contact.lead')}</p>
          <ul className="contact-list">
            {items.map(([Icon, key, value, href]) => (
              <li key={key}>
                <Icon aria-hidden="true" />
                <div>
                  <span>{t(`contact.${key}`)}</span>
                  {href ? <a href={href}><bdi dir={key === 'address' ? 'auto' : 'ltr'}>{value}</bdi></a> : <strong>{value}</strong>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} noValidate>
          <label>{t('contact.form.name')}
            <input value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          <label>{t('contact.form.type')}
            <select value={form.type} onChange={set('type')}>
              {types.map((type, i) => <option key={type} value={i}>{type}</option>)}
            </select>
          </label>
          <label>{t('contact.form.message')}
            <textarea rows="5" value={form.message} onChange={set('message')} aria-invalid={error} />
          </label>
          {error && <p className="error" role="alert">{t('contact.form.required')}</p>}
          <button type="submit" className="btn btn-primary">{t('contact.form.submit')}</button>
          <p className="note">{t('contact.form.note')}</p>
        </form>
      </div>
    </section>
  );
}
