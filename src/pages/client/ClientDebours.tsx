import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CreditCard, Download, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ClientDebours() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const debours = [
    { id: "DEB-001", date: "2024-01-15", montant: 15000, type: "Transport", statut: "paye", commande: "CMD-123" },
    { id: "DEB-002", date: "2024-01-14", montant: 8500, type: "Stockage", statut: "en_attente", commande: "CMD-124" },
    { id: "DEB-003", date: "2024-01-13", montant: 22000, type: "Douane", statut: "paye", commande: "CMD-125" },
    { id: "DEB-004", date: "2024-01-12", montant: 12000, type: "Manutention", statut: "rembourse", commande: "CMD-126" },
  ];

  const getStatutBadge = (statut: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string }> = {
      en_attente: { variant: "outline", label: "En attente" },
      paye: { variant: "default", label: "Payé" },
      rembourse: { variant: "secondary", label: "Remboursé" },
    };
    const config = variants[statut] || variants.en_attente;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleDownload = (id: string) => {
    toast({
      title: "Téléchargement",
      description: `Téléchargement du reçu ${id}`,
    });
  };

  const totalDebours = debours.reduce((acc, d) => acc + d.montant, 0);
  const totalPaye = debours.filter(d => d.statut === "paye").reduce((acc, d) => acc + d.montant, 0);
  const totalEnAttente = debours.filter(d => d.statut === "en_attente").reduce((acc, d) => acc + d.montant, 0);

  const filteredDebours = debours.filter(d =>
    d.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.commande.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <h1 className="text-3xl font-bold">Débours</h1>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Débours</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalDebours.toLocaleString()} CFA</div>
                <p className="text-xs text-muted-foreground">Ce mois-ci</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Payé</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalPaye.toLocaleString()} CFA</div>
                <p className="text-xs text-muted-foreground">Montant réglé</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En attente</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalEnAttente.toLocaleString()} CFA</div>
                <p className="text-xs text-muted-foreground">À régler</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Liste des débours</CardTitle>
              <CardDescription>Consultez vos frais et débours</CardDescription>
              <Input
                placeholder="Rechercher..."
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
                    <TableHead>Type</TableHead>
                    <TableHead>Commande</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDebours.map((debour) => (
                    <TableRow key={debour.id}>
                      <TableCell className="font-medium">{debour.id}</TableCell>
                      <TableCell>{new Date(debour.date).toLocaleDateString('fr-FR')}</TableCell>
                      <TableCell>{debour.type}</TableCell>
                      <TableCell>{debour.commande}</TableCell>
                      <TableCell>{debour.montant.toLocaleString()} CFA</TableCell>
                      <TableCell>{getStatutBadge(debour.statut)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => handleDownload(debour.id)}>
                          <Download className="h-4 w-4" />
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
