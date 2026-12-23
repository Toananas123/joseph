import { Home as HomeIcon, ChevronRight, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-[#111D10] text-white border-b-4 border-[#2F6B26]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-[#A3E635] font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              1. Identification de l’entreprise
            </h2>
            <p className="space-y-1">
              <strong>Nom commercial :</strong> {SITE_INFO.brandName}<br />
              <strong>Activité :</strong> {SITE_INFO.tradeLabel}<br />
              <strong>Adresse :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.<br />
              <strong>Horaires :</strong> {SITE_INFO.hoursDetail}.<br />
              <strong>Fiche Google Maps :</strong>{' '}
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2F6B26] font-semibold hover:underline inline-flex items-center gap-1"
              >
                Consulter la fiche officielle
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              2. Gestion des demandes de devis et données personnelles
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, téléphone, e-mail facultatif, commune et description du projet) sont enregistrées uniquement dans votre navigateur sur ce site de démonstration et ne sont transmises à aucun tiers.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              3. Sources des informations et visuels
            </h2>
            <p>
              Les informations publiques (nom, adresse, horaires, prestations, avis Google et photo principale) proviennent de la page{' '}
              <a
                href={SITE_INFO.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2F6B26] underline"
              >
                ViziPlace de Joseph paysagiste JD
              </a>
              . Les autres photographies d’illustration complètent la présentation des prestations (entretien, taille de haies, création de massifs, engazonnement et évacuation des déchets verts).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
