import React, { useState } from 'react';
import { Lock, MessageCircle, Users, Wind, Snowflake, Clock, CalendarDays } from 'lucide-react';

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
              ? 'border-sogem-orange bg-sogem-orange text-white'
              : 'border-gray-300 bg-white text-gray-700 hover:border-sogem-orange hover:text-sogem-orange'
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
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl">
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

const TarifsSection = () => (
  <section id="tarifs" className="bg-white py-20">
    <div className="container mx-auto px-4">
      <div className="mb-14 text-center">
        <h2 className="mb-4 text-4xl font-bold text-gray-900">Nos espaces &amp; tarifs</h2>
        <p className="mx-auto max-w-3xl text-xl text-gray-600">
          Des espaces sur mesure à des tarifs abordables. Choisissez votre formule et recevez votre prix
          personnalisé directement sur WhatsApp.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {espaces.map((e) => (
          <CarteEspace key={e.id} espace={e} />
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-gray-500">
        Wi-Fi et parking disponibles.
      </p>
    </div>
  </section>
);

export default TarifsSection;
