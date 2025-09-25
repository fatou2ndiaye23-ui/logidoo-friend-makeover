import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MapPin, ArrowLeftRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-illustration.png';

const Hero = () => {
  const navigate = useNavigate();
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [transportMode, setTransportMode] = useState('aerial');
  const [transportType, setTransportType] = useState('express');

  const handleSearch = () => {
    // Rediriger vers la page de devis avec les paramètres
    const params = new URLSearchParams({
      departure,
      destination,
      transportMode,
      transportType
    });
    navigate(`/quote?${params.toString()}`);
  };

  return (
    <section className="bg-gradient-subtle py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Trouvez les meilleures
                <br />
                <span className="text-primary">offres de transport</span>
                <br />
                avec <span className="text-primary">Teranga Logix</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-md">
                Obtenez votre tarif en quelques clics
              </p>
              
              <p className="text-muted-foreground">
                Renseignez l'origine, la destination et le mode de transport pour recevoir une offre personnalisée.
              </p>
            </div>

            {/* Transport Form */}
            <div className="transport-form space-y-6">
              {/* Transport Mode & Type */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Mode de transport</label>
                  <Select value={transportMode} onValueChange={setTransportMode}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aerial">Aérien</SelectItem>
                      <SelectItem value="maritime">Maritime</SelectItem>
                      <SelectItem value="terrestrial">Terrestre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Type de transport</label>
                  <Select value={transportType} onValueChange={setTransportType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="express">Express</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="economique">Économique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Location Fields */}
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-sm font-medium text-foreground">Lieu de départ</label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Entrez le lieu de départ"
                      value={departure}
                      onChange={(e) => setDeparture(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button variant="ghost" size="sm" className="rounded-full p-2">
                    <ArrowLeftRight className="h-4 w-4 text-primary" />
                  </Button>
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-foreground">Lieu de destination</label>
                  <div className="relative mt-2">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Entrez le lieu de destination"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-foreground">Date d'expédition</label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      type="date"
                      className="pl-10"
                      defaultValue={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <Button 
                onClick={handleSearch}
                className="btn-gradient w-full py-4 text-lg"
                size="lg"
              >
                <Search className="mr-2 h-5 w-5" />
                Rechercher
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img 
              src={heroImage} 
              alt="Transport et logistique" 
              className="w-full max-w-lg h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;