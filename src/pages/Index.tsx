import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import TarifsSection from '@/components/TarifsSection';
import ReservationSection from '@/components/ReservationSection';
import GallerySlider from '@/components/GallerySlider';
import ApartmentSection from '@/components/ApartmentSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import VideoPopup from '@/components/VideoPopup';

const Index = () => {
  const { hash } = useLocation();

  // Arrivée depuis une autre page avec une ancre (ex. /#services) : défiler vers la section
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TarifsSection />
        <ReservationSection />
        <GallerySlider />
        <ApartmentSection />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <VideoPopup />
    </div>
  );
};

export default Index;
