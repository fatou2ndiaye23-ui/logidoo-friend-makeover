import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const DeveloperDocumentation = () => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DeveloperSidebar />
        <main className="flex-1">
          <header className="h-16 border-b flex items-center px-4">
            <SidebarTrigger />
            <h2 className="text-xl font-semibold ml-4">Documentation API</h2>
          </header>
          <div className="container mx-auto p-6">
            <Tabs defaultValue="quickstart" className="space-y-6">
              <TabsList>
                <TabsTrigger value="quickstart">Démarrage rapide</TabsTrigger>
                <TabsTrigger value="shipments">Expéditions</TabsTrigger>
                <TabsTrigger value="tracking">Suivi</TabsTrigger>
                <TabsTrigger value="quotes">Devis</TabsTrigger>
              </TabsList>

              <TabsContent value="quickstart">
                <Card>
                  <CardHeader>
                    <CardTitle>Guide de démarrage rapide</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">1. Obtenir votre clé API</h3>
                      <p className="text-muted-foreground">
                        Rendez-vous dans la section "Clés API" pour générer votre première clé d'authentification.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">2. Faire votre première requête</h3>
                      <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`curl -X GET https://api.terangalogix.com/v1/zones \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
                      </pre>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">3. Gérer les réponses</h3>
                      <p className="text-muted-foreground mb-2">Toutes les réponses sont au format JSON :</p>
                      <pre className="bg-muted p-4 rounded text-sm">
{`{
  "success": true,
  "data": {...},
  "message": "Opération réussie"
}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shipments">
                <Card>
                  <CardHeader>
                    <CardTitle>Gestion des expéditions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Créer une expédition</h3>
                      <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`POST /api/v1/shipments

{
  "origin": "Dakar, Sénégal",
  "destination": "Paris, France",
  "weight": "2.5",
  "dimensions": "30x20x15",
  "service_type": "express",
  "package_type": "colis"
}`}
                      </pre>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Récupérer une expédition</h3>
                      <pre className="bg-muted p-4 rounded text-sm">
{`GET /api/v1/shipments/{id}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tracking">
                <Card>
                  <CardHeader>
                    <CardTitle>Suivi des expéditions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Suivre une expédition</h3>
                      <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`GET /api/v1/shipments/{id}/track

Réponse:
{
  "tracking_number": "TL123456",
  "status": "en_transit",
  "current_location": "Dakar Hub",
  "estimated_delivery": "2024-03-20T10:00:00Z",
  "history": [...]
}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quotes">
                <Card>
                  <CardHeader>
                    <CardTitle>Demandes de devis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Créer un devis</h3>
                      <pre className="bg-muted p-4 rounded text-sm overflow-x-auto">
{`POST /api/v1/quotes

{
  "departure": "Dakar",
  "destination": "Paris",
  "weight": "10kg",
  "transport_mode": "air",
  "contact_email": "client@email.com"
}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
