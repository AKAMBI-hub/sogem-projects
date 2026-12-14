import React, { useState } from 'react';
import { Calendar, Clock, Users, MessageCircle, Landmark } from 'lucide-react';
import RibCopy, { BANQUE } from '@/components/RibCopy';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const espacesList = [
  { value: 'coworking', label: 'Espace Coworking' },
  { value: 'bureau-prive', label: 'Bureau privé' },
  { value: 'salle-reunion', label: 'Salle de Réunion (2-15 places)' },
  { value: 'salle-formation', label: 'Salle de Formation (15-50 places)' },
  { value: 'salle-conference', label: 'Salle de Conférence & Fête (50-120 places)' }
];

const ReservationSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    typeEspace: '',
    nombrePersonnes: '',
    date: '',
    heure: '',
    notes: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppReservation = () => {
    if (!formData.nom || !formData.telephone || !formData.typeEspace || !formData.date) {
      toast({
        title: "Champs obligatoires manquants",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    const espaceLabel = espacesList.find(e => e.value === formData.typeEspace)?.label || formData.typeEspace;

    const message = `Bonjour, je souhaite réserver un espace chez SOGEM PALACE :

📋 *DÉTAILS DE MA RÉSERVATION :*
━━━━━━━━━━━━━━━━━━━━━
👤 *Nom :* ${formData.nom}
📞 *Téléphone :* ${formData.telephone}
🏢 *Type d'espace :* ${espaceLabel}
👥 *Nombre de personnes :* ${formData.nombrePersonnes || 'Non spécifié'}
📅 *Date :* ${formData.date}
⏰ *Heure :* ${formData.heure || 'À convenir'}
${formData.notes ? `📝 *Notes :* ${formData.notes}` : ''}
━━━━━━━━━━━━━━━━━━━━━

Merci de me confirmer la disponibilité.`;

    const whatsappUrl = `https://wa.me/2290195957142?text=${encodeURIComponent(message)}`;

    toast({
      title: "Réservation prête !",
      description: "Vous allez être redirigé vers WhatsApp.",
    });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 500);
  };

  return (
    <section id="reservation" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* En-tête */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Réservation</h2>
            <p className="text-xl text-muted-foreground">
              Réservez votre espace en quelques clics via WhatsApp
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire */}
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-sogem-gold text-white rounded-t-lg">
                <CardTitle className="text-2xl font-bold flex items-center">
                  <Calendar className="mr-3" size={24} />
                  Formulaire de réservation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Informations personnelles */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground border-b pb-2">Vos informations</h3>

                  <div>
                    <Label htmlFor="nom" className="text-sm font-medium text-foreground">
                      Nom complet *
                    </Label>
                    <Input
                      id="nom"
                      type="text"
                      placeholder="Votre nom et prénom"
                      value={formData.nom}
                      onChange={(e) => handleInputChange('nom', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="telephone" className="text-sm font-medium text-foreground">
                      Téléphone *
                    </Label>
                    <Input
                      id="telephone"
                      type="tel"
                      inputMode="tel"
                      placeholder="+229 XX XX XX XX"
                      value={formData.telephone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^\d+\s]/g, '');
                        handleInputChange('telephone', value);
                      }}
                      className="mt-1"
                    />
                  </div>
                </div>

                {/* Détails de la réservation */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground border-b pb-2">Détails de votre réservation</h3>

                  <div>
                    <Label htmlFor="typeEspace" className="text-sm font-medium text-foreground">
                      Type d'espace souhaité *
                    </Label>
                    <Select value={formData.typeEspace} onValueChange={(value) => handleInputChange('typeEspace', value)}>
                      <SelectTrigger className="mt-1 w-full">
                        <SelectValue placeholder="Sélectionnez un espace" />
                      </SelectTrigger>
                      <SelectContent className="w-full">
                        {espacesList.map((espace) => (
                          <SelectItem key={espace.value} value={espace.value} className="text-sm">
                            {espace.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nombrePersonnes" className="text-sm font-medium text-foreground">
                        Nombre de personnes
                      </Label>
                      <Input
                        id="nombrePersonnes"
                        type="number"
                        placeholder="Ex: 5"
                        min="1"
                        value={formData.nombrePersonnes}
                        onChange={(e) => handleInputChange('nombrePersonnes', e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="date" className="text-sm font-medium text-foreground">
                        Date souhaitée *
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="heure" className="text-sm font-medium text-foreground">
                      Heure souhaitée
                    </Label>
                    <Input
                      id="heure"
                      type="time"
                      value={formData.heure}
                      onChange={(e) => handleInputChange('heure', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes" className="text-sm font-medium text-foreground">
                      Notes ou demandes spéciales
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Précisez vos besoins spécifiques..."
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                </div>

                <Button
                  onClick={handleWhatsAppReservation}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] flex flex-col sm:flex-row items-center justify-center gap-2"
                  size="lg"
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>Réserver Maintenant</span>
                  </div>
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  *Champs obligatoires. En cliquant, vous serez redirigé vers notre support Whatsapp pour confirmation et validation.
                </p>
              </CardContent>
            </Card>

            {/* Informations complémentaires */}
            <div className="space-y-8">
              {/* Horaires */}
              <Card className="shadow-lg">
                <CardHeader className="bg-muted">
                  <CardTitle className="flex items-center text-foreground">
                    <Clock className="mr-2" size={20} />
                    Horaires d'ouverture
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-medium">Lundi - Dimanche</span>
                      <span className="text-sogem-gold font-semibold">8h - 22h</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>• Coworking jour : 8h - 17h</p>
                      <p>• Coworking soir : 17h - 22h</p>
                      <p>• Salles de réunion : sur réservation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Processus de réservation */}
              <Card className="shadow-lg">
                <CardHeader className="bg-muted">
                  <CardTitle className="flex items-center text-foreground">
                    <Users className="mr-2" size={20} />
                    Comment ça marche ?
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-sogem-gold text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                      <div>
                        <h4 className="font-medium text-foreground">Remplissez le formulaire</h4>
                        <p className="text-sm text-muted-foreground">Indiquez vos besoins et préférences</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-sogem-gold text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                      <div>
                        <h4 className="font-medium text-foreground">Envoi via WhatsApp</h4>
                        <p className="text-sm text-muted-foreground">Votre demande nous parvient instantanément</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-sogem-gold text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                      <div>
                        <h4 className="font-medium text-foreground">Confirmation rapide</h4>
                        <p className="text-sm text-muted-foreground">Nous confirmons la disponibilité sous 30 minutes</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Paiement par virement */}
              <Card className="shadow-lg">
                <CardHeader className="bg-muted">
                  <CardTitle className="flex items-center text-foreground">
                    <Landmark className="mr-2" size={20} />
                    Paiement par virement
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-3">
                    Une fois votre réservation confirmée, vous pouvez régler par virement sur notre compte {BANQUE}.
                  </p>
                  <RibCopy compact />
                  <p className="text-xs text-muted-foreground mt-3">
                    Envoyez ensuite la preuve du virement sur WhatsApp.
                  </p>
                </CardContent>
              </Card>

              {/* Contact direct */}
              <Card className="shadow-lg border-sogem-gold border-2">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-foreground mb-4">Besoin d'aide ?</h3>
                  <p className="text-muted-foreground mb-4">Contactez-nous directement</p>
                  <Button 
                    onClick={() => window.open('https://wa.me/2290195957142', '_blank')}
                    className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <MessageCircle className="mr-2" size={16} />
                    WhatsApp : +229 01 95 95 71 42
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
