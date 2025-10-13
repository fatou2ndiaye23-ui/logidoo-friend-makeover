import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Copy, Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export const DeveloperAPIKeys = () => {
  const [showKey, setShowKey] = useState(false);
  
  const apiKeys = [
    {
      id: 1,
      name: "Clé de production",
      key: "tl_live_pk_a1b2c3d4e5f6g7h8i9j0",
      created: "15 Jan 2024",
      lastUsed: "Il y a 2 heures",
      status: "active"
    },
    {
      id: 2,
      name: "Clé de développement",
      key: "tl_test_pk_z9y8x7w6v5u4t3s2r1q0",
      created: "10 Jan 2024",
      lastUsed: "Il y a 5 jours",
      status: "active"
    }
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DeveloperSidebar />
        <main className="flex-1">
          <header className="h-16 border-b flex items-center px-4">
            <SidebarTrigger />
            <h2 className="text-xl font-semibold ml-4">Gestion des clés API</h2>
          </header>
          <div className="container mx-auto p-6">
            <div className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Vos clés API</CardTitle>
                  <Button className="btn-gradient">
                    <Plus className="h-4 w-4 mr-2" />
                    Nouvelle clé
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {apiKeys.map((apiKey) => (
                      <Card key={apiKey.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <h3 className="font-semibold">{apiKey.name}</h3>
                              <Badge variant="outline" className="text-green-600">
                                {apiKey.status}
                              </Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm" onClick={() => setShowKey(!showKey)}>
                                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </Button>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <code className="flex-1 bg-muted p-2 rounded text-sm font-mono">
                                {showKey ? apiKey.key : apiKey.key.replace(/./g, '•')}
                              </code>
                            </div>
                            <div className="flex gap-4 text-sm text-muted-foreground">
                              <span>Créée: {apiKey.created}</span>
                              <span>Dernière utilisation: {apiKey.lastUsed}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sécurité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm text-yellow-800">
                      ⚠️ Ne partagez jamais vos clés API. Elles donnent un accès complet à votre compte.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Stockez vos clés de manière sécurisée</li>
                    <li>✓ Utilisez des clés de test pour le développement</li>
                    <li>✓ Révoquez immédiatement toute clé compromise</li>
                    <li>✓ Renouvelez vos clés régulièrement</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
