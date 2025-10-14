import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Code, Key, Globe, Zap, BookOpen, Terminal } from 'lucide-react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";

const DeveloperDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
  }, [user, navigate]);

  // Données simulées pour les clés API
  const apiKeys = [
    { 
      id: 1, 
      name: "Production Key", 
      key: "tk_prod_*********************abc123", 
      created: "2024-01-15",
      status: "active"
    },
    { 
      id: 2, 
      name: "Development Key", 
      key: "tk_dev_*********************xyz789", 
      created: "2024-02-10",
      status: "active"
    }
  ];

  const recentActivity = [
    { endpoint: "/api/v1/shipments", calls: 1247, lastUsed: "Il y a 2h" },
    { endpoint: "/api/v1/tracking", calls: 892, lastUsed: "Il y a 5h" },
    { endpoint: "/api/v1/quotes", calls: 456, lastUsed: "Il y a 1j" },
    { endpoint: "/api/v1/zones", calls: 234, lastUsed: "Il y a 2j" }
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DeveloperSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Tableau de bord Développeur</h2>
          </header>
          <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Portail Développeur
              </h1>
              <p className="text-muted-foreground">
                Bienvenue, {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <Key className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{apiKeys.length}</p>
                    <p className="text-muted-foreground">Clés API actives</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex items-center p-6">
                  <Terminal className="h-8 w-8 text-green-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">2,829</p>
                    <p className="text-muted-foreground">Appels ce mois</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center p-6">
                  <Zap className="h-8 w-8 text-yellow-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">99.9%</p>
                    <p className="text-muted-foreground">Uptime</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="keys" className="space-y-4">
              <TabsList>
                <TabsTrigger value="keys">Mes clés API</TabsTrigger>
                <TabsTrigger value="activity">Activité</TabsTrigger>
                <TabsTrigger value="docs">Documentation rapide</TabsTrigger>
              </TabsList>

              <TabsContent value="keys">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Clés API</CardTitle>
                      <Button onClick={() => navigate('/developer/api-keys')}>
                        Gérer les clés
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {apiKeys.map((key) => (
                        <Card key={key.id} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">{key.name}</h3>
                                <code className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                                  {key.key}
                                </code>
                              </div>
                              <Badge className="bg-green-500">
                                {key.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              Créée le {new Date(key.created).toLocaleDateString('fr-FR')}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity">
                <Card>
                  <CardHeader>
                    <CardTitle>Activité récente de l'API</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex justify-between items-center p-4 border border-border rounded-lg">
                          <div>
                            <code className="font-semibold">{activity.endpoint}</code>
                            <p className="text-sm text-muted-foreground mt-1">
                              Dernier appel: {activity.lastUsed}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{activity.calls}</p>
                            <p className="text-sm text-muted-foreground">appels</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="docs">
                <Card>
                  <CardHeader>
                    <CardTitle>Documentation rapide</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        <Globe className="inline mr-2 h-5 w-5" />
                        URL de base de l'API
                      </h3>
                      <code className="text-sm bg-white dark:bg-gray-900 px-3 py-2 rounded block">
                        https://api.terangalogix.com/v1
                      </code>
                    </div>

                    <div className="p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                        <Key className="inline mr-2 h-5 w-5" />
                        Authentification
                      </h3>
                      <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                        Toutes les requêtes nécessitent une clé API dans l'en-tête Authorization
                      </p>
                      <code className="text-sm bg-white dark:bg-gray-900 px-3 py-2 rounded block">
                        Authorization: Bearer YOUR_API_KEY
                      </code>
                    </div>

                    <div className="p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                      <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                        <Code className="inline mr-2 h-5 w-5" />
                        Exemple de requête
                      </h3>
                      <code className="text-sm bg-white dark:bg-gray-900 px-3 py-2 rounded block whitespace-pre">
{`curl -X GET 'https://api.terangalogix.com/v1/shipments' \\
  -H 'Authorization: Bearer YOUR_API_KEY'`}
                      </code>
                    </div>

                    <div className="flex gap-4">
                      <Button onClick={() => navigate('/developer/api')} className="flex-1">
                        <Code className="mr-2 h-4 w-4" />
                        Explorer l'API
                      </Button>
                      <Button onClick={() => navigate('/developer/documentation')} variant="outline" className="flex-1">
                        <BookOpen className="mr-2 h-4 w-4" />
                        Documentation complète
                      </Button>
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

export default DeveloperDashboard;