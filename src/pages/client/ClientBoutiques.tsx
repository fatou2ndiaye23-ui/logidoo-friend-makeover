import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Store, Plus, Edit, MapPin, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientBoutiques() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const boutiques = [
    { id: "1", nom: "Boutique Plateau", adresse: "Avenue Lamine Guèye, Dakar", telephone: "+221 33 123 45 67", statut: "active", commandes: 45 },
    { id: "2", nom: "Boutique Almadies", adresse: "Route des Almadies, Dakar", telephone: "+221 33 987 65 43", statut: "active", commandes: 32 },
    { id: "3", nom: "Boutique Thiès", adresse: "Centre-ville, Thiès", telephone: "+221 33 456 78 90", statut: "inactive", commandes: 12 },
  ];

  const handleAddBoutique = () => {
    toast({
      title: "Ajouter une boutique",
      description: "Formulaire d'ajout de boutique",
    });
  };

  const handleEdit = (id: string) => {
    toast({
      title: "Modifier la boutique",
      description: `Édition de la boutique ${id}`,
    });
  };

  const filteredBoutiques = boutiques.filter(b =>
    b.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.adresse.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Mes Boutiques</h1>
            </div>
            <Button onClick={handleAddBoutique}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une boutique
            </Button>
          </div>

          <div className="mb-6">
            <Input
              placeholder="Rechercher une boutique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredBoutiques.map((boutique) => (
              <Card key={boutique.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Store className="h-5 w-5" />
                      <CardTitle className="text-lg">{boutique.nom}</CardTitle>
                    </div>
                    <Badge variant={boutique.statut === "active" ? "default" : "secondary"}>
                      {boutique.statut === "active" ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                    <span>{boutique.adresse}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{boutique.telephone}</span>
                  </div>
                  <div className="pt-2 text-sm text-muted-foreground">
                    {boutique.commandes} commandes ce mois
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => handleEdit(boutique.id)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
