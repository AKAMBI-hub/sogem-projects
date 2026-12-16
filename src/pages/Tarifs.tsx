import React, { useEffect, useState } from 'react';
import {
  Lock, MessageCircle, Users, Wind, Snowflake, Clock, CalendarDays, Tag, MousePointerClick,
  Send, Wifi, Car, Phone, Mail, MapPin, ArrowDown,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

/**
 * Rubrique des tarifs SANS les prix : volontairement, aucun montant n'est
 * présent dans le code (sinon il serait lisible par n'importe qui).
 * Le visiteur choisit sa formule et demande le tarif sur WhatsApp.
 */

const WHATSAPP_NUMBER = '2290195957142';

type Option = { label: string; value: string };

type Espace = {
  id: string;
  nom: string;        // tel qu'il apparaît dans le message (« la salle de formation »)
  titre: string;
  image: string;
  capacites?: Option[];
  modes?: boolean;    // ventilé / climatisé
  durees: Option[];
};

const HEURE_JOUR: Option[] = [
  { label: "À l'heure", value: "à l'heure" },
  { label: 'À la journée', value: 'à la journée' },
];

const espaces: Espace[] = [
  {
    id: 'formation',
    titre: 'Salle de formation',
    nom: 'la salle de formation',
    image: '/lovable-uploads/salle-de-conference-services.jpeg',
    capacites: [15, 50, 100].map((n) => ({ label: `${n} places`, value: `${n} places` })),
    modes: true,
    durees: HEURE_JOUR,
  },
  {
    id: 'conference',
    titre: 'Salle de conférence',
    nom: 'la salle de conférence',
    image: '/lovable-uploads/salle-de-conference.jpeg',
    capacites: [15, 50, 100].map((n) => ({ label: `${n} places`, value: `${n} places` })),
    modes: true,
    durees: HEURE_JOUR,
  },
  {
    id: 'reunion',
    titre: 'Salle de réunion',
    nom: 'la salle de réunion',
    image: '/lovable-uploads/salle-reunion.jpeg',
    capacites: [15, 50, 80].map((n) => ({ label: `${n} places`, value: `${n} places` })),
    modes: true,
    durees: HEURE_JOUR,
  },
  {
    id: 'fete',
    titre: 'Salle de fête',
    nom: 'la salle de fête',
    image: '/lovable-uploads/sogempalace-salle-de-fetes.jpeg',
    capacites: [50, 80].map((n) => ({ label: `${n} places`, value: `${n} places` })),
    modes: true,
    durees: HEURE_JOUR,
  },
  {
    id: 'bureau',
    titre: 'Bureau',
    nom: 'un bureau',
    image: '/lovable-uploads/location-bureau-prive-calavi-sogem-palace.jpeg',
    modes: true,
    durees: HEURE_JOUR,
  },
  {
    id: 'coworking',
    titre: 'Espace de coworking',
    nom: "l'espace de coworking",
    image: '/lovable-uploads/coworking-espace.jpeg',
    durees: [
      { label: 'Journée (8h – 17h)', value: 'en journée (8h – 17h)' },
      { label: 'Soirée (17h – 22h)', value: 'en soirée (17h – 22h)' },
      { label: 'Dimanche', value: 'le dimanche (8h – 17h)' },
    ],
  },
];

const MODES: Option[] = [
  { label: 'Ventilé', value: 'mode ventilé' },
  { label: 'Climatisé', value: 'mode climatisé' },
];

const salutation = () => (new Date().getHours() >= 15 ? 'Bonsoir' : 'Bonjour');

const Choix = ({
  icon: Icon, options, value, onChange, label,
}: { icon: React.ElementType; options: Option[]; value: string; onChange: (v: string) => void; label: string }) => (
  <div>
    <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
      <Icon size={13} /> {label}
    </p>
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
            value === o.value
              ? 'border-sogem-gold bg-sogem-gold text-white'
              : 'border-gray-300 bg-white text-gray-700 hover:border-sogem-gold hover:text-sogem-gold'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  </div>
);

const CarteEspace = ({ espace }: { espace: Espace }) => {
  const [capacite, setCapacite] = useState(espace.capacites?.[0].value ?? '');
  const [mode, setMode] = useState(espace.modes ? MODES[0].value : '');
  const [duree, setDuree] = useState(espace.durees[0].value);

  const details = [capacite, mode, duree].filter(Boolean).join(', ');

  const demanderPrix = () => {
    const message = `${salutation()} Madame, j'ai vu votre site et j'aimerais réserver ${espace.nom} (${details}). Pouvez-vous m'indiquer le tarif ?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border-t-4 border-sogem-gold bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={espace.image} alt={espace.titre} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800 shadow">
          <Lock size={12} className="text-sogem-orange" /> Tarif sur demande
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <h3 className="text-xl font-bold text-gray-900">{espace.titre}</h3>

        {espace.capacites && (
          <Choix icon={Users} label="Capacité" options={espace.capacites} value={capacite} onChange={setCapacite} />
        )}
        {espace.modes && (
          <Choix icon={mode === MODES[1].value ? Snowflake : Wind} label="Mode" options={MODES} value={mode} onChange={setMode} />
        )}
        <Choix
          icon={espace.id === 'coworking' ? CalendarDays : Clock}
          label={espace.id === 'coworking' ? 'Créneau' : 'Durée'}
          options={espace.durees}
          value={duree}
          onChange={setDuree}
        />

        <button
          type="button"
          onClick={demanderPrix}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-green-700 hover:shadow-lg active:scale-[0.98]"
        >
          <MessageCircle size={18} /> Vérifier le prix
        </button>
      </div>
    </article>
  );
};

const etapes = [
  { icon: MousePointerClick, titre: 'Choisissez votre espace', texte: 'Sélectionnez la capacité, le mode (ventilé ou climatisé) et la durée.' },
  { icon: Send, titre: 'Cliquez sur « Vérifier le prix »', texte: 'WhatsApp s\'ouvre avec votre demande déjà rédigée : il suffit de l\'envoyer.' },
  { icon: Tag, titre: 'Recevez votre tarif', texte: 'Nous vous répondons avec le prix adapté à votre besoin.' },
];

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Bonjour Madame, j'ai vu votre site et j'aimerais avoir des informations sur la location de vos espaces."
)}`;

const Tarifs = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Tarifs des espaces | SOGEM PALACE';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* En-tête brun */}
        <section className="bg-sogem-gold pb-16 pt-28 text-white md:pb-20">
          <div className="container mx-auto max-w-4xl px-4 text-center animate-fade-in">
            <div className="mb-6 inline-flex items-center rounded-full bg-white/15 px-5 py-2.5 ring-1 ring-white/30">
              <Tag size={16} className="mr-2" />
              <span className="text-sm font-medium tracking-wide">Location d'espaces</span>
            </div>
            <h1 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Louez nos espaces <span className="underline decoration-sogem-orange decoration-4 underline-offset-8">sur mesure</span> à des tarifs abordables
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
              Formation, conférence, réunion, fête, bureau ou coworking : choisissez votre formule et recevez votre
              prix personnalisé directement sur WhatsApp.
            </p>
            <button
              onClick={() => document.getElementById('espaces')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-sogem-gold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
            >
              Voir les espaces
              <ArrowDown size={18} />
            </button>
          </div>
        </section>

        {/* Comment ça marche */}
        <section className="border-b border-gray-100 bg-white py-14">
          <div className="container mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-3">
            {etapes.map((e, i) => (
              <div key={e.titre} className="flex items-start gap-4">
                <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-sogem-gold/10 text-sogem-gold">
                  <e.icon size={22} />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-sogem-orange text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h2 className="mb-1 font-bold text-gray-900">{e.titre}</h2>
                  <p className="text-sm text-gray-600">{e.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Espaces */}
        <section id="espaces" className="scroll-mt-20 bg-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {espaces.map((e) => (
                <CarteEspace key={e.id} espace={e} />
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-600">
              <span className="flex items-center gap-2"><Wifi size={18} className="text-sogem-gold" /> Wi-Fi disponible</span>
              <span className="flex items-center gap-2"><Car size={18} className="text-sogem-gold" /> Parking</span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-sogem-gold py-16 text-white">
          <div className="container mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Une question sur nos tarifs ?</h2>
            <p className="mb-8 text-lg text-white/90">Contactez-nous, nous vous répondons avec plaisir.</p>
            <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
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
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-bold text-sogem-gold transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              <MessageCircle size={18} /> Nous écrire sur WhatsApp
            </a>
            <p className="mt-8 flex items-start justify-center gap-2 text-sm text-white/80">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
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

export default Tarifs;
