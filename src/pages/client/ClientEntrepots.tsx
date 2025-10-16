import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Warehouse, Package, TrendingUp, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientEntrepots() {
  const { toast } = useToast();

  const entrepots = [
    { 
      id: "1", 
      nom: "Entrepôt Dakar Centre", 
      adresse: "Zone Industrielle, Dakar", 
      capacite: 1000, 
      utilisation: 750,
      colis: 450,
      statut: "operationnel"
    },
    { 
      id: "2", 
      nom: "Entrepôt Thiès", 
      adresse: "Zone Franche, Thiès", 
      capacite: 500, 
      utilisation: 200,
      colis: 120,
      statut: "operationnel"
    },
    { 
      id: "3", 
      nom: "Entrepôt Saint-Louis", 
      adresse: "Port de Saint-Louis", 
      capacite: 800, 
      utilisation: 650,
      colis: 380,
      statut: "maintenance"
    },
  ];

  const handleViewDetails = (id: string, nom: string) => {
    toast({
      title: "Détails de l'entrepôt",
      description: `Affichage des détails pour ${nom}`,
    });
  };

  const totalCapacite = entrepots.reduce((acc, e) => acc + e.capacite, 0);
  const totalUtilisation = entrepots.reduce((acc, e) => acc + e.utilisation, 0);
  const totalColis = entrepots.reduce((acc, e) => acc + e.colis, 0);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Entrepôts</h1>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Capacité Totale</CardTitle>
                <Warehouse className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCapacite} m³</div>
                <p className="text-xs text-muted-foreground">Sur {entrepots.length} entrepôts</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Utilisation</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalUtilisation} m³</div>
                <p className="text-xs text-muted-foreground">
                  {((totalUtilisation / totalCapacite) * 100).toFixed(0)}% utilisé
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Colis Stockés</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalColis}</div>
                <p className="text-xs text-muted-foreground">Actuellement en stock</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {entrepots.map((entrepot) => {
              const tauxUtilisation = (entrepot.utilisation / entrepot.capacite) * 100;
              return (
                <Card key={entrepot.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Warehouse className="h-5 w-5" />
                        <CardTitle className="text-lg">{entrepot.nom}</CardTitle>
                      </div>
                      <Badge variant={entrepot.statut === "operationnel" ? "default" : "secondary"}>
                        {entrepot.statut === "operationnel" ? "Opérationnel" : "Maintenance"}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-1 mt-2">
                      <MapPin className="h-3 w-3" />
                      {entrepot.adresse}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Utilisation</span>
                        <span className="font-medium">{tauxUtilisation.toFixed(0)}%</span>
                      </div>
                      <Progress value={tauxUtilisation} />
                      <p className="text-xs text-muted-foreground mt-1">
                        {entrepot.utilisation} / {entrepot.capacite} m³
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span>{entrepot.colis} colis en stock</span>
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleViewDetails(entrepot.id, entrepot.nom)}
                    >
                      Voir les détails
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
