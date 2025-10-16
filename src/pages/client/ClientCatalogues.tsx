import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Plus, Eye, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientCatalogues() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const produits = [
    { id: "P001", nom: "Smartphone XYZ", categorie: "Électronique", prix: 250000, stock: 45, statut: "disponible" },
    { id: "P002", nom: "Chaussures Sport ABC", categorie: "Mode", prix: 35000, stock: 120, statut: "disponible" },
    { id: "P003", nom: "Ordinateur Portable Pro", categorie: "Électronique", prix: 650000, stock: 8, statut: "stock_bas" },
    { id: "P004", nom: "T-shirt Cotton", categorie: "Mode", prix: 15000, stock: 0, statut: "rupture" },
    { id: "P005", nom: "Montre Classique", categorie: "Accessoires", prix: 85000, stock: 25, statut: "disponible" },
    { id: "P006", nom: "Sac à dos Voyage", categorie: "Accessoires", prix: 45000, stock: 60, statut: "disponible" },
  ];

  const handleAddProduct = () => {
    toast({
      title: "Ajouter un produit",
      description: "Ouverture du formulaire d'ajout",
    });
  };

  const handleView = (id: string) => {
    toast({
      title: "Détails du produit",
      description: `Consultation du produit ${id}`,
    });
  };

  const handleEdit = (id: string) => {
    toast({
      title: "Modifier le produit",
      description: `Édition du produit ${id}`,
    });
  };

  const handleDelete = (id: string) => {
    toast({
      title: "Supprimer le produit",
      description: `Suppression du produit ${id}`,
      variant: "destructive",
    });
  };

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      disponible: { variant: "default", label: "Disponible" },
      stock_bas: { variant: "outline", label: "Stock bas" },
      rupture: { variant: "destructive", label: "Rupture" },
    };
    const config = variants[statut] || variants.disponible;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredProduits = produits.filter(p =>
    p.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.categorie.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProduits = produits.length;
  const produitsDisponibles = produits.filter(p => p.statut === "disponible").length;
  const stockTotal = produits.reduce((acc, p) => acc + p.stock, 0);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Catalogue Produits</h1>
            </div>
            <Button onClick={handleAddProduct}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un produit
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Produits</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalProduits}</div>
                <p className="text-xs text-muted-foreground">Dans le catalogue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Disponibles</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{produitsDisponibles}</div>
                <p className="text-xs text-muted-foreground">En stock</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stock Total</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stockTotal}</div>
                <p className="text-xs text-muted-foreground">Unités</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Liste des produits</CardTitle>
              <CardDescription>Gérez votre catalogue de produits</CardDescription>
              <Input
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm mt-4"
              />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProduits.map((produit) => (
                  <Card key={produit.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{produit.nom}</CardTitle>
                          <CardDescription className="mt-1">{produit.categorie}</CardDescription>
                        </div>
                        {getStatutBadge(produit.statut)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Prix:</span>
                        <span className="font-bold text-lg">{produit.prix.toLocaleString()} CFA</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Stock:</span>
                        <span className="font-medium">{produit.stock} unités</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Référence:</span>
                        <span className="font-mono text-sm">{produit.id}</span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleView(produit.id)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(produit.id)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleDelete(produit.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
