import React, { useState } from 'react';
import { RotateCw, Download, Maximize2 } from 'lucide-react';

const faces = [
  { key: 'recto', label: 'Recto', src: '/formations/fiche-formation-recto.jpg', alt: 'Fiche des formations SOGEM, recto : présentation et contacts' },
  { key: 'verso', label: 'Verso', src: '/formations/fiche-formation-verso.jpg', alt: 'Fiche des formations SOGEM, verso : programmes, tarifs et horaires' },
] as const;

/** La fiche papier des formations, qu'on retourne d'un clic comme une vraie fiche. */
const FicheRectoVerso = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const current = faces[isFlipped ? 1 : 0];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Choix recto / verso */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-full bg-white p-1 shadow-md border">
          {faces.map((face, i) => {
            const active = (i === 1) === isFlipped;
            return (
              <button
                key={face.key}
                onClick={() => setIsFlipped(i === 1)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active ? 'bg-sogem-orange text-white shadow' : 'text-gray-600 hover:text-sogem-orange'
                }`}
                aria-pressed={active}
              >
                {face.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* La fiche */}
      <button
        type="button"
        onClick={() => setIsFlipped((f) => !f)}
        className="flip-scene block w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sogem-orange focus-visible:ring-offset-4 rounded-2xl"
        aria-label={`Retourner la fiche (face affichée : ${current.label.toLowerCase()})`}
      >
        <div className={`flip-card w-full ${isFlipped ? 'is-flipped' : ''}`} style={{ aspectRatio: '1748 / 1240' }}>
          {faces.map((face, i) => (
            <div
              key={face.key}
              className={`flip-face rounded-2xl overflow-hidden shadow-2xl bg-white ring-1 ring-black/5 ${i === 1 ? 'flip-face-back' : ''}`}
            >
              <img src={face.src} alt={face.alt} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </button>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <button
          onClick={() => setIsFlipped((f) => !f)}
          className="inline-flex items-center gap-2 bg-sogem-orange hover:bg-sogem-orange/90 text-white font-semibold py-2.5 px-5 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
        >
          <RotateCw size={18} />
          Retourner la fiche
        </button>
        <a
          href={current.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-2 border-sogem-orange text-sogem-orange hover:bg-sogem-orange hover:text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300"
        >
          <Maximize2 size={18} />
          Agrandir
        </a>
        <a
          href={current.src}
          download={`fiche-formations-sogem-${current.key}.jpg`}
          className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 font-semibold py-2 px-5 rounded-lg transition-all duration-300"
        >
          <Download size={18} />
          Télécharger
        </a>
      </div>
    </div>
  );
};

export default FicheRectoVerso;
