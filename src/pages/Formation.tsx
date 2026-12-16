import React, { useEffect } from 'react';
import {
  CalendarDays, Clock, GraduationCap, BookOpen, Zap, Sparkles, CheckCircle2,
  Wallet, Package, IdCard, Phone, Mail, MapPin, ArrowDown,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import FicheRectoVerso from '@/components/formation/FicheRectoVerso';
import RibCopy from '@/components/RibCopy';

const INSCRIPTIONS = 'Inscriptions ouvertes toutes les semaines';

const formationsCompletes = [
  {
    title: 'Secrétariat bureautique et graphisme',
    formation: '6 mois de formation',
    stage: '3 mois de stage',
    modules: ['Gestion administrative', 'Word', 'Excel', 'PowerPoint', 'Outlook', 'Publisher', 'Photoshop', 'Illustrator', 'InDesign', 'IA'],
  },
  {
    title: 'Secrétariat bureautique',
    formation: '3 mois de formation',
    stage: '3 mois de stage',
    modules: ['Gestion administrative', 'Word', 'Excel', 'PowerPoint', 'Outlook', 'IA'],
  },
  {
    title: 'Graphisme',
    formation: '3 mois de formation',
    stage: '3 mois de stage',
    modules: ['Publisher', 'Photoshop', 'Illustrator', 'InDesign', 'Création de visuels, affiches, logos…'],
  },
];

const formationsCourtes = ['Microsoft Word et PowerPoint', 'Excel', 'Publisher'];

const autresFormations = [
  'E-commerce', 'Marketing digital', 'Développement web',
  'Métier du consultant', 'Comptabilité et gestion', 'Montage vidéo et motion design',
];

const tarifs = [
  { formation: 'Word + PowerPoint', frais: '15 000', inscription: '5 000' },
  { formation: 'Excel', frais: '10 000', inscription: '5 000' },
  { formation: 'Publisher', frais: '10 000', inscription: '5 000' },
  { formation: 'Secrétariat bureautique et notions en IA', frais: '75 000', inscription: '10 000' },
  { formation: 'Graphisme et notions en IA', frais: '80 000', inscription: '10 000' },
  { formation: 'Secrétariat bureautique + Graphisme et notions en IA', frais: '150 000', inscription: '10 000' },
];

const horaires = [
  { vague: 'Cours du matin', jours: 'Lundi, mercredi, vendredi', heures: '09h00 – 12h00' },
  { vague: 'Cours du soir', jours: 'Lundi, mercredi, vendredi', heures: '19h30 – 22h00' },
];

const WHATSAPP_URL = `https://wa.me/2290195957142?text=${encodeURIComponent(
  "Bonjour ! Je souhaite avoir des informations sur les formations du Cabinet SOGEM Consulting."
)}`;

const SectionTitle = ({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-10 h-10 bg-sogem-gold rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="text-white" size={20} />
    </div>
    <h3 className="text-2xl font-bold text-foreground">{children}</h3>
  </div>
);

const Formation = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Formations - Cabinet SOGEM Consulting | SOGEM PALACE';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* En-tête de la page */}
        <section className="relative bg-white overflow-hidden pt-24 pb-16 md:pb-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="text-center md:text-left animate-fade-in">
                <div className="inline-flex items-center bg-gray-100 text-gray-700 rounded-full px-5 py-2.5 mb-6 border border-gray-200 shadow-sm">
                  <GraduationCap size={16} className="mr-2 text-sogem-orange" />
                  <span className="text-sm font-medium tracking-wide">Cabinet SOGEM Consulting</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight mb-6">
                  Découvrez les <span className="text-sogem-orange">formations</span> qui révèlent votre{' '}
                  <span className="text-sogem-orange">potentiel</span>
                </h1>

                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
                  {['Apprenez', 'Pratiquez', 'Réussissez'].map((word) => (
                    <span key={word} className="bg-gray-700 text-white rounded-full px-5 py-1.5 text-sm font-medium">
                      {word}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 bg-sogem-orange text-white rounded-2xl px-5 py-3 mb-8 shadow-lg">
                  <CalendarDays size={20} />
                  <span className="font-semibold">{INSCRIPTIONS}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-sogem-orange hover:bg-sogem-orange/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                  >
                    S'inscrire sur WhatsApp
                  </a>
                  <button
                    onClick={() => scrollTo('fiche')}
                    className="inline-flex items-center justify-center gap-2 border-2 border-sogem-orange text-sogem-orange hover:bg-sogem-orange hover:text-white font-semibold py-2.5 px-6 rounded-lg transition-all duration-300"
                  >
                    Voir la fiche
                    <ArrowDown size={18} />
                  </button>
                </div>
              </div>

              {/* Vidéo de présentation */}
              <div className="flex justify-center md:justify-end">
                <div className="w-full max-w-[320px] rounded-[2rem] overflow-hidden shadow-2xl bg-black ring-8 ring-white">
                  <video
                    src="/formations/video-formations.mp4"
                    poster="/formations/video-formations-poster.jpg"
                    className="w-full h-auto block"
                    style={{ aspectRatio: '9 / 16' }}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fiche recto / verso */}
        <section id="fiche" className="py-20 bg-muted/30 scroll-mt-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-foreground mb-4">La fiche des formations</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Toutes les informations en un coup d'œil. Touchez la fiche pour la retourner.
              </p>
            </div>
            <FicheRectoVerso />
          </div>
        </section>

        {/* Détail des formations */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Nos formations</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choisissez entre des formations courtes et des formations complètes avec stage.
              </p>
            </div>

            {/* Formations complètes */}
            <SectionTitle icon={GraduationCap}>Formations complètes</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {formationsCompletes.map((f) => (
                <div key={f.title} className="bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 flex flex-col">
                  <h4 className="text-lg font-bold text-foreground mb-3">Formation en {f.title.toLowerCase()}</h4>
                  <div className="flex flex-wrap gap-2 mb-4 text-xs font-medium">
                    <span className="bg-sogem-orange/10 text-sogem-orange rounded-full px-3 py-1">{f.formation}</span>
                    <span className="bg-gray-100 text-gray-700 rounded-full px-3 py-1">{f.stage}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {f.modules.map((m) => (
                      <span key={m} className="text-sm text-muted-foreground border rounded-md px-2 py-0.5">{m}</span>
                    ))}
                  </div>
                  <p className="mt-auto text-sm text-gray-700 flex items-center gap-2">
                    <CalendarDays size={16} className="text-sogem-orange" />
                    Inscription : <span className="font-semibold text-sogem-orange">toutes les semaines</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {/* Formations courtes */}
              <div className="bg-card rounded-2xl shadow-lg p-6">
                <SectionTitle icon={Zap}>Formations courtes</SectionTitle>
                <ul className="space-y-3 mb-5">
                  {formationsCourtes.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-semibold text-foreground">
                      <CheckCircle2 size={20} className="text-sogem-orange flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 text-xs font-medium">
                  <span className="bg-sogem-orange/10 text-sogem-orange rounded-full px-3 py-1">2 semaines</span>
                  <span className="bg-gray-100 text-gray-700 rounded-full px-3 py-1">Inscription toutes les semaines</span>
                </div>
              </div>

              {/* Autres formations */}
              <div className="bg-card rounded-2xl shadow-lg p-6">
                <SectionTitle icon={Sparkles}>Autres formations</SectionTitle>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {autresFormations.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-semibold text-foreground">
                      <CheckCircle2 size={20} className="text-sogem-orange flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tarifs et horaires */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
              <div className="lg:col-span-3">
                <SectionTitle icon={Wallet}>Tarifs des formations</SectionTitle>
                {/* Mobile : une carte par formation */}
                <div className="sm:hidden space-y-3">
                  {tarifs.map((t) => (
                    <div key={t.formation} className="bg-card rounded-xl shadow-md p-4 border-l-4 border-sogem-orange">
                      <p className="font-semibold text-foreground mb-2">{t.formation}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Formation</span>
                        <span className="font-semibold text-foreground">{t.frais} F CFA</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Inscription</span>
                        <span className="font-semibold text-foreground">{t.inscription} F CFA</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="hidden sm:block rounded-2xl shadow-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-sogem-orange text-white text-left">
                        <th className="px-4 py-3 font-semibold">Formation</th>
                        <th className="px-4 py-3 font-semibold text-right whitespace-nowrap">Frais de formation</th>
                        <th className="px-4 py-3 font-semibold text-right whitespace-nowrap">Frais d'inscription</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tarifs.map((t) => (
                        <tr key={t.formation} className="border-b last:border-0 even:bg-muted/40">
                          <td className="px-4 py-3 font-medium text-foreground">{t.formation}</td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">{t.frais} F CFA</td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">{t.inscription} F CFA</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-2">
                <SectionTitle icon={Clock}>Horaires des cours</SectionTitle>
                <div className="space-y-4">
                  {horaires.map((h) => (
                    <div key={h.vague} className="bg-card rounded-2xl shadow-lg p-5 border-l-4 border-sogem-orange">
                      <p className="font-bold text-foreground">{h.vague}</p>
                      <p className="text-sm text-muted-foreground">{h.jours}</p>
                      <p className="text-lg font-semibold text-sogem-orange mt-1">{h.heures}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Infos pratiques */}
            <SectionTitle icon={BookOpen}>Informations pratiques</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Package size={20} className="text-sogem-orange" />
                  <h4 className="font-bold text-foreground">Fournitures</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Formation en secrétariat bureautique et graphisme :</p>
                <ul className="text-sm text-foreground space-y-1 list-disc pl-5">
                  <li>1 cahier de 300 pages</li>
                  <li>1 ordinateur</li>
                  <li>1 clé USB</li>
                  <li>1 support de cours (5 000 F CFA)</li>
                </ul>
              </div>
              <div className="bg-card rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Wallet size={20} className="text-sogem-orange" />
                  <h4 className="font-bold text-foreground">Modalités de paiement</h4>
                </div>
                <ul className="text-sm text-foreground space-y-1 list-disc pl-5">
                  <li>Paiement au centre</li>
                  <li>Versement de la première tranche pour les formations de longue durée</li>
                  <li>Ou par virement bancaire (BOA) :</li>
                </ul>
                <div className="mt-3">
                  <RibCopy compact />
                </div>
              </div>
              <div className="bg-card rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <IdCard size={20} className="text-sogem-orange" />
                  <h4 className="font-bold text-foreground">Pièce à fournir</h4>
                </div>
                <p className="text-sm text-foreground">Carte CIP pour l'inscription.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 bg-sogem-orange text-white">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à vous lancer ?</h2>
            <p className="text-lg text-white/90 mb-8">
              Contactez-nous pour vous inscrire ou poser vos questions. Inscriptions ouvertes toutes les semaines.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-4 sm:gap-x-8 mb-8 text-white">
              <a href="tel:+2290195957142" className="inline-flex items-center justify-center gap-2 hover:underline">
                <Phone size={18} /> +229 01 95 95 71 42
              </a>
              <a href="tel:+2290196533311" className="inline-flex items-center justify-center gap-2 hover:underline">
                <Phone size={18} /> +229 01 96 53 33 11
              </a>
              <a href="mailto:sogem@sogempalace.com" className="inline-flex items-center justify-center gap-2 hover:underline">
                <Mail size={18} /> sogem@sogempalace.com
              </a>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-sogem-orange font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              S'inscrire sur WhatsApp
            </a>
            <p className="mt-8 text-sm text-white/80 flex items-start justify-center gap-2">
              <MapPin size={16} className="flex-shrink-0 mt-0.5" />
              SOGEM PALACE, Tankpè : 2e Vons à gauche après la fin de la clôture IITA, en quittant le carrefour IITA pour le carrefour Tankpè
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Formation;
