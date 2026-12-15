import React, { useEffect } from 'react';
import {
  CalendarDays, PartyPopper, GraduationCap, Quote, Users, Clock, Ticket,
  CheckCircle2, Phone, Mail, MapPin, ArrowDown, Sparkles,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LazyVideo from '@/components/media/LazyVideo';
import ZoomableImage from '@/components/media/ZoomableImage';

const M = '/medias';

const WHATSAPP_URL = `https://wa.me/2290195957142?text=${encodeURIComponent(
  "Bonjour ! Je souhaite organiser un événement à SOGEM PALACE."
)}`;

const brvmPoints = [
  'Mieux gérer votre argent',
  'Investir à la BRVM pas à pas',
  'Financer les études de vos enfants',
  'Construire votre retraite',
];

const temoignages = [
  { quote: 'Le cadre est bien joli… Je n\'ai rien à reprocher.', who: 'Une cliente' },
  { quote: 'Il y avait les toilettes qui étaient tellement propres. J\'ai également aimé l\'accueil.', who: 'Une cliente' },
  { quote: 'C\'est nickel. Et à voir le climatiseur qui est tout le temps allumé…', who: 'Un client' },
  { quote: 'Un accueil chaleureux.', who: 'Un client' },
  { quote: 'On a aimé parfaitement. Venez découvrir !', who: 'Un client' },
];

const autresMoments = [
  {
    title: 'Réception et banquet',
    text: 'Grande salle dressée pour un repas de réception : tables nappées, chaises habillées, centres de table et sonorisation.',
    video: `${M}/banquet.mp4`,
    poster: `${M}/banquet.jpg`,
    duration: '23 s',
  },
  {
    title: 'Cérémonie',
    text: 'Salle décorée de ballons, chaises housses blanches et tapis rouge, prête pour accueillir une cérémonie.',
    video: `${M}/ceremonie.mp4`,
    poster: `${M}/ceremonie.jpg`,
    duration: '47 s',
  },
];

const Tag = ({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-sogem-orange/10 px-3 py-1 text-sm font-semibold text-sogem-orange">
    <Icon size={15} /> {children}
  </span>
);

const Evenements = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Événements | SOGEM PALACE';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* En-tête */}
        <section className="bg-white pt-28 pb-16 md:pb-20">
          <div className="container mx-auto max-w-4xl px-4 text-center animate-fade-in">
            <div className="mb-6 inline-flex items-center rounded-full border border-gray-200 bg-gray-100 px-5 py-2.5 text-gray-700 shadow-sm">
              <PartyPopper size={16} className="mr-2 text-sogem-orange" />
              <span className="text-sm font-medium tracking-wide">Événements à SOGEM PALACE</span>
            </div>
            <h1 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Ils ont choisi <span className="text-sogem-orange">SOGEM PALACE</span> pour leurs événements
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
              Galas, formations, séminaires, réceptions et cérémonies : découvrez en images les moments
              organisés dans nos salles.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() => scrollTo('evenements-liste')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sogem-orange px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-sogem-orange/90 hover:shadow-lg active:scale-[0.98]"
              >
                Voir les événements
                <ArrowDown size={18} />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-sogem-orange px-6 py-2.5 font-semibold text-sogem-orange transition-all duration-300 hover:bg-sogem-orange hover:text-white"
              >
                Organiser mon événement
              </a>
            </div>
          </div>
        </section>

        {/* Gala COCIS */}
        <section id="evenements-liste" className="scroll-mt-20 bg-gray-50 py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="grid items-start gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-14">
              <LazyVideo
                src={`${M}/gala-cocis.mp4`}
                poster={`${M}/gala-cocis.jpg`}
                title="Gala des 15 ans du COCIS"
                duration="48 s"
                className="mx-auto max-w-[320px]"
              />

              <div>
                <div className="mb-4 flex flex-wrap gap-2">
                  <Tag icon={PartyPopper}>Soirée de gala</Tag>
                  <Tag icon={CalendarDays}>Juillet 2026</Tag>
                </div>
                <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Gala des 15 ans du COCIS</h2>
                <p className="mb-8 text-lg text-gray-600">
                  Le Comité d'Organisation des Camps d'Intégration et de Solidarité (COCIS) a célébré ses
                  15 ans d'existence lors d'une soirée de gala à SOGEM PALACE : salle décorée, table
                  d'honneur, gâteau d'anniversaire et moments festifs.
                </p>

                <ZoomableImage
                  src={`${M}/gala-cocis-photo.jpg`}
                  alt="Table d'honneur du gala des 15 ans du COCIS à SOGEM PALACE"
                  className="mb-8 aspect-[16/9]"
                />

                {/* Témoignage */}
                <figure className="rounded-2xl border-l-4 border-sogem-orange bg-white p-6 shadow-lg md:p-8">
                  <Quote size={32} className="mb-3 text-sogem-orange/40" />
                  <blockquote className="mb-5 text-lg italic leading-relaxed text-gray-800">
                    « Votre professionnalisme, votre accueil et votre rigueur ont fait de SOGEM PALACE le
                    cadre idéal pour une soirée réussie à 100 %. Le COCIS vous recommande. »
                  </blockquote>
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <figcaption>
                      <span className="block font-bold text-gray-900">Augustin NZALY</span>
                      <span className="text-sm text-gray-600">Président Fondateur du COCIS · lettre du 06 juillet 2026</span>
                    </figcaption>
                    <ZoomableImage
                      src={`${M}/recommandation-cocis.jpg`}
                      alt="Lettre de recommandation du COCIS adressée à SOGEM PALACE"
                      className="w-28 flex-shrink-0 aspect-[3/4] sm:w-32"
                      imgClassName="object-top"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Formation BRVM */}
        <section className="bg-white py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-10 max-w-3xl">
              <div className="mb-4 flex flex-wrap gap-2">
                <Tag icon={GraduationCap}>Formation</Tag>
                <Tag icon={CalendarDays}>Samedi 29 août 2026</Tag>
              </div>
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Maîtrisez la BRVM</h2>
              <p className="text-lg text-gray-600">
                Une formation en présentiel animée par <strong className="text-gray-900">Josaphat KPOGBA</strong>,
                webmaster et investisseur à la BRVM (Bourse Régionale des Valeurs Mobilières), pour apprendre
                à faire fructifier son argent.
              </p>
            </div>

            <div className="grid items-start gap-8 md:grid-cols-3">
              <ZoomableImage
                src={`${M}/brvm-flyer.jpg`}
                alt="Affiche de la formation Maîtrisez la BRVM du 29 août 2026 à SOGEM PALACE"
                className="aspect-[4/5]"
              />

              <div className="rounded-2xl bg-gray-50 p-6 shadow-lg md:p-8">
                <h3 className="mb-4 text-xl font-bold text-gray-900">Au programme</h3>
                <ul className="mb-6 space-y-3">
                  {brvmPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-sogem-orange" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="space-y-3 border-t border-gray-200 pt-5 text-sm text-gray-700">
                  <p className="flex items-center gap-2"><Users size={18} className="text-sogem-gold" /> 30 places, en présentiel et club restreint</p>
                  <p className="flex items-center gap-2"><Clock size={18} className="text-sogem-gold" /> 1re vague 9h–12h · 2e vague 14h–17h</p>
                  <p className="flex items-center gap-2"><Ticket size={18} className="text-sogem-gold" /> Pass unique : 10 000 FCFA</p>
                </div>
              </div>

              <LazyVideo
                src={`${M}/seminaire.mp4`}
                poster={`${M}/seminaire.jpg`}
                title="Séminaire de formation"
                duration="1 min 30"
                className="mx-auto max-w-[300px]"
              />
            </div>
          </div>
        </section>

        {/* Autres moments */}
        <section className="bg-gray-50 py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">D'autres moments chez SOGEM PALACE</h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Nos salles s'adaptent à chaque type d'événement.
              </p>
            </div>
            <div className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-2">
              {autresMoments.map((m) => (
                <article key={m.title} className="flex flex-col">
                  <LazyVideo src={m.video} poster={m.poster} title={m.title} duration={m.duration} className="mx-auto max-w-[300px]" />
                  <h3 className="mt-5 text-xl font-bold text-gray-900">{m.title}</h3>
                  <p className="mt-2 text-gray-600">{m.text}</p>
                </article>
              ))}
            </div>
            <div className="mx-auto mt-12 max-w-xl">
              <ZoomableImage
                src={`${M}/ceremonie-photo.jpg`}
                alt="Salle de cérémonie décorée de ballons à SOGEM PALACE"
                className="aspect-[4/3]"
              />
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="bg-white py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-sogem-orange/10 px-3 py-1 text-sm font-semibold text-sogem-orange">
                <Quote size={15} /> Témoignages
              </span>
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Nos clients en parlent mieux que nous</h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Nous leur avons demandé ce qu'ils ont aimé chez nous. Voici ce qu'ils ont répondu.
              </p>
            </div>

            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-14">
              <LazyVideo
                src={`${M}/temoignages.mp4`}
                poster={`${M}/temoignages.jpg`}
                title="Nos clients nous parlent de leur satisfaction"
                duration="1 min 49"
                className="mx-auto max-w-[320px]"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                {temoignages.map((t, i) => (
                  <figure
                    key={t.quote}
                    className={`rounded-2xl border-l-4 border-sogem-orange bg-gray-50 p-5 shadow-md ${i === 0 ? 'sm:col-span-2' : ''}`}
                  >
                    <Quote size={22} className="mb-2 text-sogem-orange/40" />
                    <blockquote className="mb-3 italic leading-relaxed text-gray-800">« {t.quote} »</blockquote>
                    <figcaption className="text-sm font-semibold text-gray-600">{t.who} · en vidéo</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="bg-sogem-orange py-16 text-white">
          <div className="container mx-auto max-w-4xl px-4 text-center">
            <Sparkles size={36} className="mx-auto mb-4 text-white/80" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Votre événement chez nous ?</h2>
            <p className="mb-8 text-lg text-white/90">
              Gala, anniversaire, séminaire, formation, conférence ou réception : contactez-nous pour
              réserver la salle qui vous convient.
            </p>
            <div className="mb-8 flex flex-col justify-center gap-4 text-white sm:flex-row sm:flex-wrap sm:gap-x-8">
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
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-bold text-sogem-orange transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              Réserver sur WhatsApp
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

export default Evenements;
