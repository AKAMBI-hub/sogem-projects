import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Volume2, VolumeX, GraduationCap, ArrowRight } from 'lucide-react';

const SEEN_KEY = 'sogem-video-popup-seen';
const VIDEO_SRC = '/formations/video-formations.mp4';
const DELAY_MS = 3000; // délai minimum avant d'afficher la pub
const MAX_WAIT_MS = 60000; // au-delà, connexion trop lente : on n'affiche pas la pub

/**
 * Vidéo publicitaire des formations, affichée 3 secondes après l'arrivée
 * sur le site (une seule fois par visite). Elle ne prend pas tout l'écran
 * et se ferme toute seule à la fin de la lecture, ou avant avec le bouton
 * « Fermer », un clic à côté, ou la touche Échap.
 *
 * La vidéo est téléchargée entièrement en arrière-plan avant d'être affichée,
 * pour qu'elle ne se fige jamais sur une connexion lente :
 * - prête avant 3 s : elle s'affiche à 3 s ;
 * - prête plus tard : elle s'affiche dès que le téléchargement est terminé ;
 * - pas prête après 60 s (ou mode économie de données) : pas de pub pour cette visite.
 */
const VideoPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const controller = new AbortController();
    let objectUrl: string | null = null;
    let minDelayDone = false;
    let videoReady = false;
    let cancelled = false;

    const openIfReady = () => {
      if (cancelled || !minDelayDone || !videoReady) return;
      setIsOpen(true);
      sessionStorage.setItem(SEEN_KEY, '1');
    };

    const minDelayTimer = setTimeout(() => {
      minDelayDone = true;
      openIfReady();
    }, DELAY_MS);

    const giveUpTimer = setTimeout(() => {
      if (videoReady) return;
      cancelled = true;
      controller.abort();
    }, MAX_WAIT_MS);

    fetch(VIDEO_SRC, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setVideoUrl(objectUrl);
        videoReady = true;
        clearTimeout(giveUpTimer);
        openIfReady();
      })
      .catch(() => undefined); // échec ou abandon : simplement pas de pub

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(minDelayTimer);
      clearTimeout(giveUpTimer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  const close = useCallback(() => {
    videoRef.current?.pause();
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted) video.play().catch(() => undefined);
  };

  const goToFormations = () => {
    close();
    navigate('/formation');
  };

  if (!isOpen || !videoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Vidéo de présentation des formations"
    >
      {/* Fond : un clic à côté de la vidéo la ferme */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] animate-in fade-in duration-300"
        onClick={close}
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-500 max-w-[92vw]">
        {/* Barre du haut avec le bouton Fermer bien visible */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 border-b">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-sogem-orange flex items-center justify-center flex-shrink-0">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-900 truncate">Nos formations</span>
          </div>

          <button
            onClick={close}
            className="relative flex items-center gap-1.5 rounded-full bg-gray-900 hover:bg-gray-700 text-white pl-3 pr-2.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sogem-orange focus-visible:ring-offset-2 motion-safe:animate-close-attention"
            aria-label="Fermer la vidéo"
          >
            <span className="absolute inset-0 rounded-full bg-sogem-orange/50 motion-safe:animate-close-ring pointer-events-none" aria-hidden="true" />
            <span className="relative">Fermer</span>
            <X size={18} strokeWidth={3} className="relative" />
          </button>
        </div>

        {/* Vidéo verticale, taille limitée pour ne pas couvrir tout l'écran */}
        <div className="video-popup-frame relative bg-black mx-auto">
          <video
            ref={videoRef}
            src={videoUrl}
            poster="/formations/video-formations-poster.jpg"
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={close}
          />

          <button
            onClick={toggleSound}
            className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white text-xs font-medium px-3 py-2 backdrop-blur-sm transition-colors"
            aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {isMuted ? 'Activer le son' : 'Couper le son'}
          </button>
        </div>

        {/* Appel à l'action */}
        <div className="p-3">
          <button
            onClick={goToFormations}
            className="w-full flex items-center justify-center gap-2 bg-sogem-orange hover:bg-sogem-orange/90 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
          >
            Découvrir les formations
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPopup;
