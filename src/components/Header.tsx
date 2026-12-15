
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

type NavItem = { label: string; section?: string; to?: string };

const navItems: NavItem[] = [
  { label: 'Accueil', section: 'accueil' },
  { label: 'Services', section: 'services' },
  { label: 'Tarifs', section: 'tarifs' },
  { label: 'Formation', to: '/formation' },
  { label: 'Événements', to: '/evenements' },
  { label: 'Réservation', section: 'reservation' },
  { label: 'Galerie', section: 'galerie' },
  { label: 'Localisation', section: 'localisation' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  // Sur la page d'accueil : défilement vers la section.
  // Depuis une autre page (ex. Formation) : retour à l'accueil puis défilement.
  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const goToPage = (to: string) => {
    setIsMenuOpen(false);
    if (location.pathname === to) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(to);
    }
  };

  const linkClass = (item: NavItem, mobile = false) => {
    const active = item.to ? location.pathname === item.to : false;
    return [
      mobile ? 'block px-4' : '',
      'transition-colors cursor-pointer',
      active ? 'text-sogem-orange font-semibold' : 'text-gray-700 hover:text-sogem-orange',
    ].join(' ');
  };

  const renderLink = (item: NavItem, mobile = false) => {
    const href = item.to ?? `/#${item.section}`;
    return (
      <a
        key={item.label}
        href={href}
        onClick={(e) => {
          e.preventDefault();
          if (item.to) goToPage(item.to);
          else if (item.section) scrollToSection(item.section);
        }}
        className={linkClass(item, mobile)}
        aria-current={item.to && location.pathname === item.to ? 'page' : undefined}
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              setIsMenuOpen(false);
              if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img
                src="/lovable-uploads/logo_sogem-palace.png"
                alt="SOGEM PALACE Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">SOGEM PALACE</h1>
              <p className="text-xs text-gray-500">Centre d'affaires & Coworking</p>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => renderLink(item))}
          </nav>

          {/* Contact Info Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Phone size={16} />
              <a href="tel:+2290195957142" className="hover:text-sogem-orange transition-colors">
                +229 01 95 95 71 42
              </a>
            </div>
            <Button
              onClick={() => scrollToSection('reservation')}
              className="bg-sogem-orange hover:bg-sogem-orange-dark text-white"
            >
              Réserver
            </Button>
          </div>

          {/* Menu Mobile */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile Ouvert */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="py-4 space-y-4">
              {navItems.map((item) => renderLink(item, true))}
              <div className="px-4 pt-4 border-t">
                <div className="flex items-center space-x-2 mb-3">
                  <Phone size={16} />
                  <a href="tel:+2290195957142" className="text-sogem-orange">
                    +229 01 95 95 71 42
                  </a>
                </div>
                <Button
                  onClick={() => scrollToSection('reservation')}
                  className="w-full bg-sogem-orange hover:bg-sogem-orange-dark text-white"
                >
                  Réserver maintenant
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
