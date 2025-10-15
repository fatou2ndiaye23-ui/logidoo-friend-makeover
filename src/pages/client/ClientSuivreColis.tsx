import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Package, Truck, CheckCircle, Clock } from 'lucide-react';

export const ClientSuivreColis = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);

  // Données d'exemple pour le tracking
  const handleTrack = () => {
    if (trackingNumber) {
      // Simulation de résultat de tracking
      setTrackingResult({
        trackingNumber: trackingNumber,
        status: 'in_transit',
        currentLocation: 'Centre de tri Paris',
        departure: 'Paris, France',
        destination: 'Dakar, Sénégal',
        estimatedDelivery: '2024-01-25',
        history: [
          {
            date: '2024-01-20 14:30',
            location: 'Paris, France',
            status: 'Colis pris en charge',
            description: 'Votre colis a été pris en charge par notre service'
          },
          {
            date: '2024-01-20 18:45',
            location: 'Centre de tri Paris',
            status: 'En cours de traitement',
            description: 'Colis en cours de traitement au centre de tri'
          },
          {
            date: '2024-01-21 08:00',
            location: 'Aéroport Charles de Gaulle',
            status: 'En transit',
            description: 'Colis en route vers la destination'
          },
          {
            date: '2024-01-22 10:30',
            location: 'En vol',
            status: 'Transport aérien',
            description: 'Colis en cours de transport aérien'
          }
        ]
      });
    }
  };

  const getStatusIcon = (index: number, total: number) => {
    if (index < total - 1) {
      return <CheckCircle className="h-6 w-6 text-green-500" />;
    }
    return <Clock className="h-6 w-6 text-blue-500" />;
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Suivre mon colis</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            {/* Search Card */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Entrez votre numéro de suivi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Ex: TR123456789"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      className="pl-10"
                      onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                    />
                  </div>
                  <Button onClick={handleTrack}>
                    Suivre le colis
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Result */}
            {trackingResult && (
              <>
                {/* Status Overview */}
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="flex items-start gap-4">
                        <Truck className="h-12 w-12 text-primary" />
                        <div>
                          <h3 className="text-xl font-semibold mb-1">
                            Suivi: {trackingResult.trackingNumber}
                          </h3>
                          <p className="text-muted-foreground">
                            {trackingResult.departure} → {trackingResult.destination}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-blue-500">En transit</Badge>
                    </div>
                    
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Position actuelle</p>
                          <p className="text-sm text-muted-foreground">{trackingResult.currentLocation}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Livraison estimée</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(trackingResult.estimatedDelivery).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tracking History */}
                <Card>
                  <CardHeader>
                    <CardTitle>Historique de livraison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {trackingResult.history.map((event: any, index: number) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            {getStatusIcon(index, trackingResult.history.length)}
                            {index < trackingResult.history.length - 1 && (
                              <div className="w-0.5 h-full bg-border mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                              <h4 className="font-semibold">{event.status}</h4>
                              <p className="text-sm text-muted-foreground">{event.date}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              <MapPin className="h-4 w-4 inline mr-1" />
                              {event.location}
                            </p>
                            <p className="text-sm">{event.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {!trackingResult && (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Suivez votre colis en temps réel</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Entrez votre numéro de suivi pour voir la position actuelle et l'historique complet de votre colis
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
