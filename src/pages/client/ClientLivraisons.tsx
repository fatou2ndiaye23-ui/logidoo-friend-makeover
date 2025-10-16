import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Truck, Search, MapPin, Calendar, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientLivraisons() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const livraisons = [
    { id: "LIV-001", destination: "Dakar, Plateau", statut: "en_cours", date: "2024-01-15", livreur: "Moussa Diop", colis: 3 },
    { id: "LIV-002", destination: "Thiès, Centre", statut: "livree", date: "2024-01-14", livreur: "Fatou Sall", colis: 1 },
    { id: "LIV-003", destination: "Saint-Louis, Nord", statut: "planifiee", date: "2024-01-16", livreur: "Ibrahima Fall", colis: 5 },
    { id: "LIV-004", destination: "Mbour, Petite Côte", statut: "en_cours", date: "2024-01-15", livreur: "Awa Dieng", colis: 2 },
  ];

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      planifiee: { variant: "outline", label: "Planifiée" },
      en_cours: { variant: "default", label: "En cours" },
      livree: { variant: "secondary", label: "Livrée" },
      echec: { variant: "destructive", label: "Échec" },
    };
    const config = variants[statut] || variants.planifiee;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleTrack = (id: string) => {
    toast({
      title: "Suivi de livraison",
      description: `Ouverture du suivi pour ${id}`,
    });
  };

  const filteredLivraisons = livraisons.filter(liv =>
    liv.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    liv.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    liv.livreur.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Livraisons</h1>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Livraisons</CardTitle>
                <Truck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{livraisons.length}</div>
                <p className="text-xs text-muted-foreground">Ce mois-ci</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En cours</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{livraisons.filter(l => l.statut === "en_cours").length}</div>
                <p className="text-xs text-muted-foreground">Livraisons actives</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Livrées</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{livraisons.filter(l => l.statut === "livree").length}</div>
                <p className="text-xs text-muted-foreground">Aujourd'hui</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Liste des livraisons</CardTitle>
              <CardDescription>Gérez et suivez vos livraisons</CardDescription>
              <div className="flex items-center gap-2 mt-4">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par numéro, destination ou livreur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="max-w-sm"
                />
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>N° Livraison</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Livreur</TableHead>
                    <TableHead>Colis</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLivraisons.map((livraison) => (
                    <TableRow key={livraison.id}>
                      <TableCell className="font-medium">{livraison.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {livraison.destination}
                        </div>
                      </TableCell>
                      <TableCell>{livraison.livreur}</TableCell>
                      <TableCell>{livraison.colis}</TableCell>
                      <TableCell>{new Date(livraison.date).toLocaleDateString('fr-FR')}</TableCell>
                      <TableCell>{getStatutBadge(livraison.statut)}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => handleTrack(livraison.id)}>
                          Suivre
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </SidebarProvider>
  );
}
