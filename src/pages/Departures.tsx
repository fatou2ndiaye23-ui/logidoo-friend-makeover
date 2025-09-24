import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plane, Ship, Truck, MapPin, Calendar, Clock, Search } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Departures = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all');

  const departures = [
    {
      id: 1,
      destination: 'New York, USA',
      departure: 'Dakar, Sénégal',
      mode: 'aerial',
      icon: Plane,
      date: '2024-09-28',
      time: '14:30',
      capacity: '85%',
      price: '450€',
      status: 'available'
    },
    {
      id: 2,
      destination: 'Marseille, France',
      departure: 'Casablanca, Maroc',
      mode: 'maritime',
      icon: Ship,
      date: '2024-09-30',
      time: '08:00',
      capacity: '65%',
      price: '280€',
      status: 'available'
    },
    {
      id: 3,
      destination: 'Madrid, Espagne',
      departure: 'Bamako, Mali',
      mode: 'terrestrial',
      icon: Truck,
      date: '2024-10-02',
      time: '06:00',
      capacity: '92%',
      price: '320€',
      status: 'almost-full'
    },
    {
      id: 4,
      destination: 'London, UK',
      departure: 'Abidjan, Côte d\'Ivoire',
      mode: 'aerial',
      icon: Plane,
      date: '2024-10-05',
      time: '16:45',
      capacity: '45%',
      price: '520€',
      status: 'available'
    },
    {
      id: 5,
      destination: 'Brussels, Belgique',
      departure: 'Conakry, Guinée',
      mode: 'maritime',
      icon: Ship,
      date: '2024-10-08',
      time: '12:00',
      capacity: '100%',
      price: '350€',
      status: 'full'
    }
  ];

  const filteredDepartures = departures.filter(departure => {
    const matchesSearch = departure.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         departure.departure.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMode = filterMode === 'all' || departure.mode === filterMode;
    return matchesSearch && matchesMode;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success';
      case 'almost-full': return 'bg-warning';
      case 'full': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'almost-full': return 'Presque complet';
      case 'full': return 'Complet';
      default: return 'Indisponible';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Prochains Départs
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Découvrez tous nos prochains départs et réservez votre place dès maintenant
            </p>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Rechercher par destination ou départ..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterMode} onValueChange={setFilterMode}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les modes</SelectItem>
                    <SelectItem value="aerial">Aérien</SelectItem>
                    <SelectItem value="maritime">Maritime</SelectItem>
                    <SelectItem value="terrestrial">Terrestre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Departures List */}
          <div className="grid gap-6">
            {filteredDepartures.map((departure) => {
              const IconComponent = departure.icon;
              return (
                <Card key={departure.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                      {/* Transport Mode Icon */}
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="outline">
                          {departure.mode === 'aerial' && 'Aérien'}
                          {departure.mode === 'maritime' && 'Maritime'}
                          {departure.mode === 'terrestrial' && 'Terrestre'}
                        </Badge>
                      </div>

                      {/* Route Information */}
                      <div className="flex-1 grid md:grid-cols-3 gap-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-foreground">{departure.departure}</p>
                            <p className="text-sm text-muted-foreground">Départ</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <div>
                            <p className="font-medium text-foreground">{departure.destination}</p>
                            <p className="text-sm text-muted-foreground">Destination</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-foreground">{departure.date}</p>
                            <p className="text-sm text-muted-foreground flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {departure.time}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex flex-col items-end space-y-3">
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">{departure.price}</p>
                            <p className="text-sm text-muted-foreground">À partir de</p>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(departure.status)}>
                              {getStatusText(departure.status)}
                            </Badge>
                            <p className="text-sm text-muted-foreground mt-1">Capacité: {departure.capacity}</p>
                          </div>
                        </div>
                        
                        <Button 
                          className="btn-gradient"
                          disabled={departure.status === 'full'}
                        >
                          {departure.status === 'full' ? 'Complet' : 'Réserver'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredDepartures.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="mb-4">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Aucun départ trouvé
                  </h3>
                  <p className="text-muted-foreground">
                    Essayez de modifier vos critères de recherche
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Departures;