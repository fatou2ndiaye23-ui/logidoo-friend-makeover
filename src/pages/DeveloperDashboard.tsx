import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Code, Database, Key, Globe, BookOpen, Zap } from 'lucide-react';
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

  const apiEndpoints = [
    {
      method: 'GET',
      endpoint: '/api/v1/shipments',
      description: 'Récupérer la liste de toutes les expéditions',
      status: 'Actif'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/shipments',
      description: 'Créer une nouvelle expédition',
      status: 'Actif'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/shipments/{id}',
      description: 'Récupérer les détails d\'une expédition',
      status: 'Actif'
    },
    {
      method: 'PUT',
      endpoint: '/api/v1/shipments/{id}',
      description: 'Mettre à jour une expédition',
      status: 'Actif'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/shipments/{id}/track',
      description: 'Suivre une expédition en temps réel',
      status: 'Actif'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/quotes',
      description: 'Créer une demande de devis',
      status: 'Actif'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/quotes/{id}',
      description: 'Récupérer un devis',
      status: 'Actif'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/zones',
      description: 'Récupérer les zones de livraison disponibles',
      status: 'Actif'
    }
  ];

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-green-500';
      case 'POST': return 'bg-blue-500';
      case 'PUT': return 'bg-yellow-500';
      case 'DELETE': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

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
              Portail développeur
            </h1>
            <p className="text-muted-foreground">
              Bienvenue, {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="flex items-center p-6">
                <Code className="h-8 w-8 text-primary mr-4" />
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-muted-foreground">APIs disponibles</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center p-6">
                <Zap className="h-8 w-8 text-green-500 mr-4" />
                <div>
                  <p className="text-2xl font-bold">99.9%</p>
                  <p className="text-muted-foreground">Disponibilité</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <Globe className="h-8 w-8 text-blue-500 mr-4" />
                <div>
                  <p className="text-2xl font-bold">120ms</p>
                  <p className="text-muted-foreground">Temps de réponse</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <Key className="h-8 w-8 text-yellow-500 mr-4" />
                <div>
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-muted-foreground">Clés API actives</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="api" className="space-y-4">
            <TabsList>
              <TabsTrigger value="api">API Explorer</TabsTrigger>
              <TabsTrigger value="docs">Documentation</TabsTrigger>
              <TabsTrigger value="keys">Clés API</TabsTrigger>
              <TabsTrigger value="examples">Exemples</TabsTrigger>
            </TabsList>

            <TabsContent value="api">
              <Card>
                <CardHeader>
                  <CardTitle>Points de terminaison API</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {apiEndpoints.map((endpoint, index) => (
                      <Card key={index} className="border border-border">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center space-x-3">
                              <Badge className={getMethodColor(endpoint.method)}>
                                {endpoint.method}
                              </Badge>
                              <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                                {endpoint.endpoint}
                              </code>
                            </div>
                            <Badge variant="outline" className="text-green-600">
                              {endpoint.status}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground text-sm">
                            {endpoint.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="docs">
              <Card>
                <CardHeader>
                  <CardTitle>Documentation de l'API</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Authentification</h3>
                    <p className="text-muted-foreground mb-4">
                      Toutes les requêtes API doivent inclure votre clé API dans l'en-tête Authorization.
                    </p>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                      Authorization: Bearer YOUR_API_KEY
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">URL de base</h3>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                      https://api.terangalogix.com/v1
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Formats de réponse</h3>
                    <p className="text-muted-foreground">
                      Toutes les réponses sont au format JSON avec les codes de statut HTTP standard.
                    </p>
                  </div>

                  <Button onClick={() => navigate('/api')} className="btn-gradient">
                    Voir la documentation complète
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="keys">
              <Card>
                <CardHeader>
                  <CardTitle>Gestion des clés API</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-yellow-800 text-sm">
                        🔑 Générez votre clé API pour commencer à utiliser nos services.
                      </p>
                    </div>
                    
                    <Button className="btn-gradient">
                      Générer une nouvelle clé API
                    </Button>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Clé API de développement</label>
                      <div className="flex space-x-2">
                        <code className="flex-1 p-2 bg-muted rounded text-sm font-mono">
                          tl_dev_****************************
                        </code>
                        <Button variant="outline" size="sm">
                          Copier
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="examples">
              <Card>
                <CardHeader>
                  <CardTitle>Exemples de code</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Créer une expédition</h3>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
{`curl -X POST https://api.terangalogix.com/v1/shipments \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "origin": "Dakar, Sénégal",
    "destination": "Paris, France",
    "weight": "2.5kg",
    "dimensions": "30x20x15cm",
    "service_type": "express"
  }'`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Suivre une expédition</h3>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <pre className="text-sm">
{`curl -X GET https://api.terangalogix.com/v1/shipments/TL123456/track \\
  -H "Authorization: Bearer YOUR_API_KEY"`}
                      </pre>
                    </div>
                  </div>

                  <Button onClick={() => navigate('/examples')} variant="outline">
                    Voir plus d'exemples
                  </Button>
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