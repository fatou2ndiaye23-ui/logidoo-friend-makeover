import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Boxes, Weight, TrendingUp, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientLoads() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const loads = [
    { 
      id: "LOAD-001", 
      date: "2024-01-15", 
      destination: "Dakar → Thiès",
      poids: 2500,
      capacite: 3000,
      colis: 45,
      statut: "en_cours",
      vehicule: "Camion-A123"
    },
    { 
      id: "LOAD-002", 
      date: "2024-01-14", 
      destination: "Saint-Louis → Dakar",
      poids: 1800,
      capacite: 2000,
      colis: 32,
      statut: "livre",
      vehicule: "Camion-B456"
    },
    { 
      id: "LOAD-003", 
      date: "2024-01-16", 
      destination: "Dakar → Kaolack",
      poids: 3200,
      capacite: 4000,
      colis: 58,
      statut: "planifie",
      vehicule: "Camion-C789"
    },
  ];

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      planifie: { variant: "outline", label: "Planifié" },
      en_cours: { variant: "default", label: "En cours" },
      livre: { variant: "secondary", label: "Livré" },
    };
    const config = variants[statut] || variants.planifie;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleViewLoad = (id: string) => {
    toast({
      title: "Détails du chargement",
      description: `Consultation du load ${id}`,
    });
  };

  const filteredLoads = loads.filter(l =>
    l.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.vehicule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalLoads = loads.length;
  const loadsEnCours = loads.filter(l => l.statut === "en_cours").length;
  const poidsTotal = loads.reduce((acc, l) => acc + l.poids, 0);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Loads (Chargements)</h1>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Loads</CardTitle>
                <Boxes className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalLoads}</div>
                <p className="text-xs text-muted-foreground">Ce mois-ci</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En cours</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{loadsEnCours}</div>
                <p className="text-xs text-muted-foreground">Actifs</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Poids Total</CardTitle>
                <Weight className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{poidsTotal.toLocaleString()} kg</div>
                <p className="text-xs text-muted-foreground">Transporté</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Liste des chargements</CardTitle>
              <CardDescription>Gérez et suivez vos chargements groupés</CardDescription>
              <Input
                placeholder="Rechercher un load..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm mt-4"
              />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredLoads.map((load) => {
                  const tauxRemplissage = (load.poids / load.capacite) * 100;
                  return (
                    <Card key={load.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">{load.id}</CardTitle>
                            <CardDescription>{load.destination}</CardDescription>
                          </div>
                          {getStatutBadge(load.statut)}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Date</p>
                            <p className="font-medium">{new Date(load.date).toLocaleDateString('fr-FR')}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Véhicule</p>
                            <p className="font-medium">{load.vehicule}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Colis</p>
                            <p className="font-medium flex items-center gap-1">
                              <Package className="h-4 w-4" />
                              {load.colis}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Poids</p>
                            <p className="font-medium">{load.poids.toLocaleString()} kg</p>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Taux de remplissage</span>
                            <span className="font-medium">{tauxRemplissage.toFixed(0)}%</span>
                          </div>
                          <Progress value={tauxRemplissage} />
                          <p className="text-xs text-muted-foreground mt-1">
                            {load.poids} / {load.capacite} kg
                          </p>
                        </div>

                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => handleViewLoad(load.id)}
                        >
                          Voir les détails
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
}
