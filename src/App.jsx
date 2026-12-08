import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import Event from './components/Event';
import About from './components/About';
import Work from './components/Work';
import Journey from './components/Journey';
import Initiatives from './components/Initiatives';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { t } = useTranslation();
  return (
    <>
      <a className="skip" href="#main">{t('nav.skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <Event />
        <About />
        <Work />
        <Journey />
        <Initiatives />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
