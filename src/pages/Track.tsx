import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Package, MapPin, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Track = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingInfo, setTrackingInfo] = useState(null);

  const handleTrack = () => {
    // Simulation de données de suivi
    setTrackingInfo({
      number: trackingNumber,
      status: 'En transit',
      location: 'Centre de tri - Paris',
      estimatedDelivery: '2024-09-25',
      timeline: [
        { date: '2024-09-20', status: 'Colis pris en charge', location: 'Dakar' },
        { date: '2024-09-21', status: 'En transit', location: 'Aéroport - Dakar' },
        { date: '2024-09-22', status: 'Arrivé à destination', location: 'Aéroport - Paris' },
        { date: '2024-09-23', status: 'En cours de livraison', location: 'Centre de tri - Paris' },
      ]
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Suivre mon colis
            </h1>
            <p className="text-muted-foreground text-lg">
              Entrez votre numéro de suivi pour connaître l'état de votre expédition
            </p>
          </div>

          {/* Tracking Form */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Entrez votre numéro de suivi"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="h-12"
                  />
                </div>
                <Button 
                  onClick={handleTrack}
                  className="btn-gradient h-12 px-8"
                  disabled={!trackingNumber.trim()}
                >
                  <Search className="mr-2 h-4 w-4" />
                  Rechercher
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tracking Results */}
          {trackingInfo && (
            <div className="space-y-6">
              {/* Status Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Package className="h-5 w-5 text-primary" />
                    <span>Colis #{trackingInfo.number}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <div>
                        <p className="font-medium text-foreground">{trackingInfo.status}</p>
                        <p className="text-sm text-muted-foreground">Statut actuel</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">{trackingInfo.location}</p>
                        <p className="text-sm text-muted-foreground">Position actuelle</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">{trackingInfo.estimatedDelivery}</p>
                        <p className="text-sm text-muted-foreground">Livraison estimée</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Historique du suivi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trackingInfo.timeline.map((event, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${
                            index === trackingInfo.timeline.length - 1 
                              ? 'bg-primary' 
                              : 'bg-success'
                          }`}></div>
                          {index < trackingInfo.timeline.length - 1 && (
                            <div className="w-px h-8 bg-border mt-2"></div>
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                              <p className="font-medium text-foreground">{event.status}</p>
                              <p className="text-sm text-muted-foreground">{event.location}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 md:mt-0">
                              {event.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Track;