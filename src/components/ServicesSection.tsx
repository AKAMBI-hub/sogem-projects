import React from 'react';
import { Crown, Wifi, Car, Zap, MessageSquare, MonitorCheck, HardDrive, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ServicesSection = () => {
  const services = [
    {
      id: 'coworking',
      title: "Espace Coworking",
      subtitle: "Espace Ouvert",
      description: "L'énergie d'une communauté pour booster votre productivité au quotidien.",
      image: "/lovable-uploads/coworking-espace.jpeg",
    },
    {
      id: 'bureau-prive',
      title: "Bureaux Privés",
      subtitle: "Cadre confidentiel",
      description: "Un cadre calme et confidentiel pour vos rendez-vous d'affaires.",
      image: "/lovable-uploads/location-bureau-prive-sogem-palace.jpeg",
    },
    {
      id: 'salle-reunion',
      title: "Salle de Réunion",
      subtitle: "2 à 15 places",
      description: "Parfaite pour les petits comités, entretiens ou ateliers restreints.",
      image: "/lovable-uploads/salle-reunion.jpeg",
      capacity: "2 à 15 places",
    },
    {
      id: 'salle-formation',
      title: "Salle de Formation",
      subtitle: "15 à 50 places",
      description: "Un environnement spacieux pour vos séminaires et présentations collectives.",
      image: "/lovable-uploads/salle-de-conference-services.jpeg",
      capacity: "15 à 50 places",
    },
    {
      id: 'salle-conference',
      title: "Salle de Conférence & Fête",
      subtitle: "50 à 120 places",
      description: "Le plus grand espace pour vos conférences, mariages ou ateliers de masse.",
      image: "/lovable-uploads/sogempalace-salle-de-fetes.jpeg",
      capacity: "50 à 120 places",
    }
  ];

  const amenities = [
    { name: "Wi-Fi haut débit", icon: Wifi },
    { name: "Projecteur", icon: HardDrive },
    { name: "Secrétariat disponible", icon: MessageSquare },
    { name: "Parking gratuit", icon: Car },
    { name: "Tableau blanc", icon: MonitorCheck },
    { name: "Groupe électrogène", icon: Zap }
  ];

  const scrollToReservation = () => {
    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Espaces de Travail & Événements</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Des Solutions Flexibles pour Freelances, Entreprises et Organisateurs d'événements à Abomey-Calavi.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={service.id} 
              className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-card overflow-hidden group"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "https://placehold.co/400x300/f0f0f0/333333?text=SOGEM+PALACE";
                  }} 
                />
                {service.capacity && (
                  <Badge className="absolute top-3 left-3 bg-foreground/80 text-background">
                    <Users className="w-3 h-3 mr-1" />
                    {service.capacity}
                  </Badge>
                )}
              </div>

              <CardHeader className="pb-2">
                <div className="w-10 h-10 bg-sogem-gold rounded-lg flex items-center justify-center mb-3">
                  <Crown className="text-white" size={20} />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <p className="text-sm text-sogem-orange font-medium">{service.subtitle}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{service.description}</p>

                <button 
                  onClick={scrollToReservation}
                  className="w-full bg-sogem-orange hover:bg-sogem-orange/90 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                >
                  Réserver
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Équipements inclus */}
        <div className="bg-card rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Équipements & Services Disponibles</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {amenities.map((amenity, index) => {
              const IconComponent = amenity.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-sogem-gold rounded-full flex items-center justify-center mx-auto mb-3 transition-transform duration-300 group-hover:scale-110">
                    <IconComponent className="text-white" size={28} />
                  </div>
                  <p className="text-sm font-medium text-foreground">{amenity.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
