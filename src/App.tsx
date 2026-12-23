import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute, CITIES } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Paysagiste ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/entretien-jardin':
        applyPageSeo({
          title: 'Entretien de jardin & Taille de haies (91) | Joseph paysagiste JD',
          description:
            'Tonte de pelouse, reprise des contours, taille de haies et arbustes, et évacuation des déchets verts à Marcoussis (91460) et dans les communes voisines.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Entretien de jardin', route: '/entretien-jardin' },
          ],
        });
        break;
      case '/creation-amenagement':
        applyPageSeo({
          title: 'Création, Plantations & Engazonnement (91) | Joseph paysagiste JD',
          description:
            'Création de massifs de vivaces et d’arbustes, préparation du sol, semis ou pose de gazon en rouleau et devis conseil gratuit à Marcoussis (91460).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Création & aménagement', route: '/creation-amenagement' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Réalisations Paysagiste Marcoussis (91) | Joseph paysagiste JD',
          description:
            'Découvrez les réalisations d’entretien de jardin, taille de haies et buis, création de massifs et engazonnement à Marcoussis et dans l’Essonne (91).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: `Paysagiste autour de Marcoussis (${CITIES.length} villes, 91) | Joseph paysagiste JD`,
          description:
            'Marcoussis, Nozay, Villejust, Montlhéry, Linas, La Ville-du-Bois, Bruyères-le-Châtel, Fontenay-lès-Briis, Arpajon, Longjumeau et communes voisines.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | Joseph paysagiste JD (Marcoussis 91)',
          description:
            'Demandez un devis gratuit auprès de Joseph paysagiste JD, 10 All. Aymar de la Baume Pluvinel, 91460 Marcoussis. Ouvert du lundi au samedi de 9h à 18h.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | Joseph paysagiste JD (91460 Marcoussis)',
          description:
            'Mentions légales et informations pratiques de Joseph paysagiste JD, 10 All. Aymar de la Baume Pluvinel, 91460 Marcoussis.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'Joseph paysagiste JD | Paysagiste à Marcoussis (91460)',
          description:
            'Jardins créés et entretenus avec précision à Marcoussis (91460) et dans l’Essonne (91). Entretien, taille de haies, création de massifs et engazonnement. Noté 5,0/5 sur Google (12 avis).',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/entretien-jardin':
        return <ServicesPage mode="entretien" onNavigate={navigate} />;
      case '/creation-amenagement':
        return <ServicesPage mode="creation" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
