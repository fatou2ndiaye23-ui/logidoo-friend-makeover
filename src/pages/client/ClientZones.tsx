import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Navigation, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function ClientZones() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const { data: zones = [], isLoading } = useQuery({
    queryKey: ['delivery_zones'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('delivery_zones')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data || [];
    },
  });

  const handleViewZone = (id: string, nom: string) => {
    toast({
      title: "Détails de la zone",
      description: `Consultation de la zone ${nom}`,
    });
  };

  const filteredZones = zones.filter(z =>
    z.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    z.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const zonesActives = zones.filter(z => z.status === 'active').length;
  const tarifMoyen = zones.length > 0 ? zones.reduce((acc, z) => acc + Number(z.tariff), 0) / zones.length : 0;
  const totalCommunes = zones.reduce((acc, z) => acc + (z.communes || 0), 0);

  if (isLoading) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <ClientSidebar />
          <main className="flex-1 p-6">
            <div className="flex items-center justify-center h-full">
              <p>Chargement...</p>
            </div>
          </main>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Zones de Livraison</h1>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Zones</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{zones.length}</div>
                <p className="text-xs text-muted-foreground">{zonesActives} actives</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tarif Moyen</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{tarifMoyen.toLocaleString()} CFA</div>
                <p className="text-xs text-muted-foreground">Par livraison</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Couverture</CardTitle>
                <Navigation className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCommunes}</div>
                <p className="text-xs text-muted-foreground">Communes desservies</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Zones disponibles</CardTitle>
              <CardDescription>Consultez les zones de livraison et leurs tarifs</CardDescription>
              <Input
                placeholder="Rechercher une zone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm mt-4"
              />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredZones.map((zone) => (
                  <Card key={zone.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{zone.name}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <MapPin className="h-3 w-3" />
                            {zone.region}
                          </CardDescription>
                        </div>
                        <Badge variant={zone.status === 'active' ? "default" : "secondary"}>
                          {zone.status === 'active' ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tarif:</span>
                        <span className="font-medium">{Number(zone.tariff).toLocaleString()} CFA</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Délai:</span>
                        <span className="font-medium">{zone.delivery_time}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Communes:</span>
                        <span className="font-medium">{zone.communes || 0}</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => handleViewZone(zone.id, zone.name)}
                      >
                        Voir les détails
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
}
