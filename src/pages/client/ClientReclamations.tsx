import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, Plus, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ClientReclamations() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newReclamation, setNewReclamation] = useState({ commande: "", sujet: "", description: "" });

  const reclamations = [
    { 
      id: "REC-001", 
      date: "2024-01-15", 
      commande: "CMD-123", 
      sujet: "Colis endommagé", 
      statut: "en_cours",
      priorite: "haute"
    },
    { 
      id: "REC-002", 
      date: "2024-01-14", 
      commande: "CMD-124", 
      sujet: "Livraison retardée", 
      statut: "resolue",
      priorite: "moyenne"
    },
    { 
      id: "REC-003", 
      date: "2024-01-13", 
      commande: "CMD-125", 
      sujet: "Erreur de facturation", 
      statut: "nouvelle",
      priorite: "basse"
    },
  ];

  const handleSubmitReclamation = () => {
    if (!newReclamation.commande || !newReclamation.sujet || !newReclamation.description) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir tous les champs",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Réclamation créée",
      description: "Votre réclamation a été soumise avec succès",
    });
    setDialogOpen(false);
    setNewReclamation({ commande: "", sujet: "", description: "" });
  };

  const handleViewDetails = (id: string) => {
    toast({
      title: "Détails de la réclamation",
      description: `Affichage de ${id}`,
    });
  };

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      nouvelle: { variant: "outline", label: "Nouvelle" },
      en_cours: { variant: "default", label: "En cours" },
      resolue: { variant: "secondary", label: "Résolue" },
      fermee: { variant: "destructive", label: "Fermée" },
    };
    const config = variants[statut] || variants.nouvelle;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPrioriteBadge = (priorite: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      basse: { variant: "secondary", label: "Basse" },
      moyenne: { variant: "outline", label: "Moyenne" },
      haute: { variant: "destructive", label: "Haute" },
    };
    const config = variants[priorite] || variants.basse;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredReclamations = reclamations.filter(r =>
    r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.commande.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.sujet.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalReclamations = reclamations.length;
  const reclamationsEnCours = reclamations.filter(r => r.statut === "en_cours").length;
  const reclamationsResolues = reclamations.filter(r => r.statut === "resolue").length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Réclamations</h1>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Nouvelle réclamation
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Créer une réclamation</DialogTitle>
                  <DialogDescription>
                    Décrivez votre problème et nous le traiterons rapidement
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Numéro de commande</label>
                    <Input
                      placeholder="CMD-XXX"
                      value={newReclamation.commande}
                      onChange={(e) => setNewReclamation({ ...newReclamation, commande: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Sujet</label>
                    <Input
                      placeholder="Résumez votre problème"
                      value={newReclamation.sujet}
                      onChange={(e) => setNewReclamation({ ...newReclamation, sujet: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Description</label>
                    <Textarea
                      placeholder="Décrivez en détail votre réclamation..."
                      value={newReclamation.description}
                      onChange={(e) => setNewReclamation({ ...newReclamation, description: e.target.value })}
                      rows={5}
                    />
                  </div>
                </div>
                <Button onClick={handleSubmitReclamation} className="w-full">
                  Soumettre la réclamation
                </Button>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalReclamations}</div>
                <p className="text-xs text-muted-foreground">Réclamations</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En cours</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{reclamationsEnCours}</div>
                <p className="text-xs text-muted-foreground">En traitement</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Résolues</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{reclamationsResolues}</div>
                <p className="text-xs text-muted-foreground">Ce mois</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Mes réclamations</CardTitle>
              <CardDescription>Suivez l'état de vos réclamations</CardDescription>
              <Input
                placeholder="Rechercher une réclamation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm mt-4"
              />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Référence</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Commande</TableHead>
                    <TableHead>Sujet</TableHead>
                    <TableHead>Priorité</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReclamations.map((reclamation) => (
                    <TableRow key={reclamation.id}>
                      <TableCell className="font-medium">{reclamation.id}</TableCell>
                      <TableCell>{new Date(reclamation.date).toLocaleDateString('fr-FR')}</TableCell>
                      <TableCell>{reclamation.commande}</TableCell>
                      <TableCell>{reclamation.sujet}</TableCell>
                      <TableCell>{getPrioriteBadge(reclamation.priorite)}</TableCell>
                      <TableCell>{getStatutBadge(reclamation.statut)}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => handleViewDetails(reclamation.id)}>
                          Détails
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
