import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Package, MapPin, Download, Filter } from 'lucide-react';

export const ClientHistorique = () => {
  const [filterPeriod, setFilterPeriod] = useState('all');

  // Données d'exemple
  const history = [
    {
      id: '1',
      reference: 'REF-2024-001',
      departure: 'Paris',
      destination: 'Dakar',
      date: '2024-01-15',
      deliveryDate: '2024-01-20',
      status: 'delivered',
      weight: '50 kg',
      cost: '450 €'
    },
    {
      id: '2',
      reference: 'REF-2023-125',
      departure: 'Lyon',
      destination: 'Abidjan',
      date: '2023-12-10',
      deliveryDate: '2023-12-18',
      status: 'delivered',
      weight: '25 kg',
      cost: '320 €'
    },
    {
      id: '3',
      reference: 'REF-2023-098',
      departure: 'Marseille',
      destination: 'Douala',
      date: '2023-11-05',
      deliveryDate: '2023-11-12',
      status: 'delivered',
      weight: '100 kg',
      cost: '680 €'
    },
    {
      id: '4',
      reference: 'REF-2023-067',
      departure: 'Paris',
      destination: 'Lomé',
      date: '2023-10-20',
      deliveryDate: '2023-10-28',
      status: 'delivered',
      weight: '75 kg',
      cost: '520 €'
    }
  ];

  const getMonthsAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const months = (now.getFullYear() - date.getFullYear()) * 12 + now.getMonth() - date.getMonth();
    return months;
  };

  const filteredHistory = history.filter(item => {
    if (filterPeriod === 'all') return true;
    const monthsAgo = getMonthsAgo(item.date);
    if (filterPeriod === '1month') return monthsAgo <= 1;
    if (filterPeriod === '3months') return monthsAgo <= 3;
    if (filterPeriod === '6months') return monthsAgo <= 6;
    return true;
  });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Historique</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <Package className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{history.length}</p>
                    <p className="text-sm text-muted-foreground">Livraisons totales</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Calendar className="h-8 w-8 text-green-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">100%</p>
                    <p className="text-sm text-muted-foreground">Taux de succès</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Package className="h-8 w-8 text-blue-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">
                      {history.reduce((sum, item) => sum + parseInt(item.weight), 0)} kg
                    </p>
                    <p className="text-sm text-muted-foreground">Poids total envoyé</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filter */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <h3 className="font-semibold">Historique des livraisons</h3>
                  <Select value={filterPeriod} onValueChange={setFilterPeriod}>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Période" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tout l'historique</SelectItem>
                      <SelectItem value="1month">Dernier mois</SelectItem>
                      <SelectItem value="3months">3 derniers mois</SelectItem>
                      <SelectItem value="6months">6 derniers mois</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* History List */}
            <div className="space-y-4">
              {filteredHistory.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-lg">{item.reference}</h3>
                          <Badge className="bg-green-500">Livré</Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-start gap-2">
                            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Trajet</p>
                              <p className="text-sm text-muted-foreground">
                                {item.departure} → {item.destination}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <Package className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Poids</p>
                              <p className="text-sm text-muted-foreground">{item.weight}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Date d'envoi</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(item.date).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Date de livraison</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(item.deliveryDate).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-between items-end gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Coût total</p>
                          <p className="text-2xl font-bold text-primary">{item.cost}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger la facture
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredHistory.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Aucune livraison dans cette période</p>
                  <p className="text-sm text-muted-foreground">
                    Ajustez le filtre pour voir plus d'historique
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
