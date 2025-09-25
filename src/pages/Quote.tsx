import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Quote = () => {
  const [formData, setFormData] = useState({
    departure: '',
    destination: '',
    transportMode: '',
    packageType: '',
    weight: '',
    dimensions: '',
    description: '',
    urgency: '',
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  });

  const handleInputChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Map form data to database column names
      const dbData = {
        departure: formData.departure,
        destination: formData.destination,
        transport_mode: formData.transportMode,
        package_type: formData.packageType,
        weight: formData.weight,
        dimensions: formData.dimensions,
        description: formData.description,
        urgency: formData.urgency,
        contact_name: formData.contactName,
        contact_email: formData.contactEmail,
        contact_phone: formData.contactPhone
      };

      const { error } = await supabase
        .from('quotes')
        .insert([dbData]);
      
      if (error) throw error;
      
      alert('Demande de devis envoyée avec succès !');
      // Reset form
      setFormData({
        departure: '', destination: '', transportMode: '', packageType: '',
        weight: '', dimensions: '', description: '', urgency: '',
        contactName: '', contactEmail: '', contactPhone: ''
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Erreur lors de l\'envoi de la demande');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Demande de cotation
            </h1>
            <p className="text-muted-foreground text-lg">
              Obtenez un devis personnalisé pour votre expédition
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Transport Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  <span>Détails du transport</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Lieu de départ *</label>
                    <Input
                      placeholder="Ville, pays"
                      value={formData.departure}
                      onChange={(e) => handleInputChange('departure', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Lieu de destination *</label>
                    <Input
                      placeholder="Ville, pays"
                      value={formData.destination}
                      onChange={(e) => handleInputChange('destination', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Mode de transport *</label>
                    <Select value={formData.transportMode} onValueChange={(value) => handleInputChange('transportMode', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un mode" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aerial">Aérien</SelectItem>
                        <SelectItem value="maritime">Maritime</SelectItem>
                        <SelectItem value="terrestrial">Terrestre</SelectItem>
                        <SelectItem value="multimodal">Multimodal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Urgence</label>
                    <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Niveau d'urgence" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard (7-14 jours)</SelectItem>
                        <SelectItem value="express">Express (3-7 jours)</SelectItem>
                        <SelectItem value="urgent">Urgent (1-3 jours)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Package Details */}
            <Card>
              <CardHeader>
                <CardTitle>Détails du colis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Type de colis</label>
                    <Select value={formData.packageType} onValueChange={(value) => handleInputChange('packageType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Type de marchandise" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="documents">Documents</SelectItem>
                        <SelectItem value="electronics">Électronique</SelectItem>
                        <SelectItem value="clothing">Vêtements</SelectItem>
                        <SelectItem value="food">Produits alimentaires</SelectItem>
                        <SelectItem value="fragile">Fragile</SelectItem>
                        <SelectItem value="other">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Poids (kg) *</label>
                    <Input
                      type="number"
                      placeholder="Ex: 25"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Dimensions (L x l x H en cm)</label>
                  <Input
                    placeholder="Ex: 50 x 30 x 20"
                    value={formData.dimensions}
                    onChange={(e) => handleInputChange('dimensions', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description détaillée</label>
                  <Textarea
                    placeholder="Décrivez le contenu de votre colis..."
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Informations de contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nom complet *</label>
                    <Input
                      placeholder="Votre nom"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email *</label>
                    <Input
                      type="email"
                      placeholder="votre@email.com"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Téléphone</label>
                  <Input
                    type="tel"
                    placeholder="+33 1 23 45 67 89"
                    value={formData.contactPhone}
                    onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="text-center">
              <Button type="submit" className="btn-gradient px-12 py-4 text-lg">
                <Send className="mr-2 h-5 w-5" />
                Envoyer la demande
              </Button>
            </div>
          </form>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Quote;