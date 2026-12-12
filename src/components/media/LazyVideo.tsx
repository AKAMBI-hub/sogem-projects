import React, { useState } from 'react';
import { Play } from 'lucide-react';

type LazyVideoProps = {
  src: string;
  poster: string;
  title: string;
  duration?: string;
  className?: string;
};

/**
 * Affiche seulement l'image d'aperçu. La vidéo n'est téléchargée qu'au clic,
 * pour que la page reste légère même avec plusieurs vidéos.
 */
const LazyVideo = ({ src, poster, title, duration, className = '' }: LazyVideoProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-black shadow-xl ${className}`}
      style={{ aspectRatio: '9 / 16' }}
    >
      {playing ? (
        <video
          src={src}
          poster={poster}
          className="absolute inset-0 h-full w-full object-contain"
          controls
          autoPlay
          playsInline
          preload="auto"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Lire la vidéo : ${title}`}
        >
          <img
            src={poster}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sogem-orange text-white shadow-lg ring-4 ring-white/40 transition-transform duration-300 group-hover:scale-110">
            <Play size={28} className="ml-1" fill="currentColor" />
          </span>
          <span className="absolute bottom-4 left-4 right-4 text-left text-white">
            <span className="block text-base font-semibold leading-snug">{title}</span>
            {duration && <span className="text-sm text-white/80">Vidéo · {duration}</span>}
          </span>
        </button>
      )}
    </div>
  );
};

export default LazyVideo;
