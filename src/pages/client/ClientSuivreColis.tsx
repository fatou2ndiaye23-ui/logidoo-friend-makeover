import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const ClientSuivreColis = () => {
  const { user } = useAuth();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [searchedNumber, setSearchedNumber] = useState('');

  const { data: trackingResult, isLoading } = useQuery({
    queryKey: ['tracking', searchedNumber, user?.id],
    queryFn: async () => {
      if (!searchedNumber || !user) return null;
      
      const { data: tracking, error } = await supabase
        .from('tracking')
        .select(`
          *,
          order:orders(*)
        `)
        .eq('tracking_number', searchedNumber)
        .maybeSingle();
      
      if (error) throw error;
      return tracking;
    },
    enabled: !!searchedNumber && !!user,
  });

  const handleTrack = () => {
    if (trackingNumber) {
      setSearchedNumber(trackingNumber);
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
            {trackingResult && trackingResult.order && (
              <>
                {/* Status Overview */}
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="flex items-start gap-4">
                        <Truck className="h-12 w-12 text-primary" />
                        <div>
                          <h3 className="text-xl font-semibold mb-1">
                            Suivi: {trackingResult.tracking_number}
                          </h3>
                          <p className="text-muted-foreground">
                            {trackingResult.order.departure} → {trackingResult.order.destination}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-blue-500">{trackingResult.status}</Badge>
                    </div>
                    
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Position actuelle</p>
                          <p className="text-sm text-muted-foreground">{trackingResult.current_location || 'En transit'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Livraison estimée</p>
                          <p className="text-sm text-muted-foreground">
                            {trackingResult.estimated_delivery ? new Date(trackingResult.estimated_delivery).toLocaleDateString('fr-FR') : 'À définir'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Informations de la commande</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Numéro de commande:</span>
                        <span className="font-medium">{trackingResult.order.order_number}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Poids:</span>
                        <span className="font-medium">{trackingResult.order.weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Nombre de colis:</span>
                        <span className="font-medium">{trackingResult.order.package_count}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Date de création:</span>
                        <span className="font-medium">{new Date(trackingResult.order.created_at).toLocaleDateString('fr-FR')}</span>
                      </div>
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
