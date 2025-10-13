import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const DeveloperAPI = () => {
  const endpoints = [
    { method: 'GET', path: '/api/v1/shipments', desc: 'Liste des expéditions' },
    { method: 'POST', path: '/api/v1/shipments', desc: 'Créer une expédition' },
    { method: 'GET', path: '/api/v1/shipments/{id}', desc: 'Détails expédition' },
    { method: 'PUT', path: '/api/v1/shipments/{id}', desc: 'Modifier expédition' },
    { method: 'GET', path: '/api/v1/shipments/{id}/track', desc: 'Suivi expédition' },
    { method: 'POST', path: '/api/v1/quotes', desc: 'Demande de devis' },
    { method: 'GET', path: '/api/v1/quotes/{id}', desc: 'Récupérer un devis' },
    { method: 'GET', path: '/api/v1/zones', desc: 'Zones de livraison' },
  ];

  const getMethodColor = (method: string) => {
    const colors: Record<string, string> = {
      GET: 'bg-green-500',
      POST: 'bg-blue-500',
      PUT: 'bg-yellow-500',
      DELETE: 'bg-red-500'
    };
    return colors[method] || 'bg-gray-500';
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DeveloperSidebar />
        <main className="flex-1">
          <header className="h-16 border-b flex items-center px-4">
            <SidebarTrigger />
            <h2 className="text-xl font-semibold ml-4">API Teranga Logix</h2>
          </header>
          <div className="container mx-auto p-6">
            <Tabs defaultValue="endpoints" className="space-y-6">
              <TabsList>
                <TabsTrigger value="endpoints">Points de terminaison</TabsTrigger>
                <TabsTrigger value="auth">Authentification</TabsTrigger>
                <TabsTrigger value="errors">Codes d'erreur</TabsTrigger>
              </TabsList>

              <TabsContent value="endpoints">
                <Card>
                  <CardHeader>
                    <CardTitle>API REST - Points de terminaison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {endpoints.map((endpoint, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 border rounded">
                          <div className="flex items-center gap-3">
                            <Badge className={getMethodColor(endpoint.method)}>{endpoint.method}</Badge>
                            <code className="text-sm">{endpoint.path}</code>
                          </div>
                          <span className="text-sm text-muted-foreground">{endpoint.desc}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="auth">
                <Card>
                  <CardHeader>
                    <CardTitle>Authentification API</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Bearer Token</h3>
                      <p className="text-muted-foreground mb-2">Incluez votre clé API dans l'en-tête Authorization :</p>
                      <pre className="bg-muted p-4 rounded text-sm">Authorization: Bearer YOUR_API_KEY</pre>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">URL de base</h3>
                      <pre className="bg-muted p-4 rounded text-sm">https://api.terangalogix.com/v1</pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="errors">
                <Card>
                  <CardHeader>
                    <CardTitle>Codes de réponse HTTP</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">200 OK</span>
                        <span className="text-muted-foreground">Requête réussie</span>
                      </div>
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">201 Created</span>
                        <span className="text-muted-foreground">Ressource créée</span>
                      </div>
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">400 Bad Request</span>
                        <span className="text-muted-foreground">Requête invalide</span>
                      </div>
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">401 Unauthorized</span>
                        <span className="text-muted-foreground">Authentification requise</span>
                      </div>
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">404 Not Found</span>
                        <span className="text-muted-foreground">Ressource introuvable</span>
                      </div>
                      <div className="flex justify-between p-2 border-b">
                        <span className="font-mono">500 Internal Server Error</span>
                        <span className="text-muted-foreground">Erreur serveur</span>
                      </div>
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
