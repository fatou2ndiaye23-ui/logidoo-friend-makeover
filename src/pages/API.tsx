import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code, Book, Zap, Shield, Globe, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API = () => {
  const navigate = useNavigate();
  const apiFeatures = [
    {
      icon: Zap,
      title: "API REST rapide",
      description: "Temps de réponse < 200ms pour toutes les requêtes"
    },
    {
      icon: Shield,
      title: "Sécurité avancée",
      description: "Authentification OAuth 2.0 et chiffrement end-to-end"
    },
    {
      icon: Globe,
      title: "Couverture mondiale",
      description: "Accès à notre réseau de transport international"
    },
    {
      icon: Smartphone,
      title: "SDKs mobiles",
      description: "Bibliothèques pour iOS, Android et React Native"
    }
  ];

  const endpoints = [
    {
      method: "POST",
      endpoint: "/api/v1/shipments",
      description: "Créer un nouvel envoi",
      status: "Stable"
    },
    {
      method: "GET",
      endpoint: "/api/v1/shipments/{id}/track",
      description: "Suivre un envoi en temps réel",
      status: "Stable"
    },
    {
      method: "GET",
      endpoint: "/api/v1/quotes",
      description: "Obtenir un devis de transport",
      status: "Stable"
    },
    {
      method: "POST",
      endpoint: "/api/v1/webhooks",
      description: "Configurer des notifications",
      status: "Beta"
    }
  ];

  const sdks = [
    {
      language: "JavaScript",
      package: "npm install @terangalogix/js-sdk",
      documentation: "/docs/javascript"
    },
    {
      language: "Python",
      package: "pip install terangalogix-python",
      documentation: "/docs/python"
    },
    {
      language: "PHP",
      package: "composer require terangalogix/php-sdk",
      documentation: "/docs/php"
    },
    {
      language: "Java",
      package: "maven: com.terangalogix:java-sdk",
      documentation: "/docs/java"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">Portail Développeur</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Intégrez facilement nos services logistiques dans vos applications avec notre API moderne et nos SDKs.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Button className="btn-gradient" onClick={() => navigate('/auth')}>
              Commencer gratuitement
            </Button>
            <Button variant="outline" onClick={() => navigate('/documentation')}>
              <Book className="h-4 w-4 mr-2" />
              Documentation
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {apiFeatures.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mx-auto" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* API Documentation */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Documentation API</h2>
          
          <Tabs defaultValue="endpoints" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
              <TabsTrigger value="authentication">Authentification</TabsTrigger>
              <TabsTrigger value="sdks">SDKs</TabsTrigger>
            </TabsList>
            
            <TabsContent value="endpoints" className="space-y-4">
              <div className="grid gap-4">
                {endpoints.map((endpoint, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge variant={endpoint.method === 'GET' ? 'secondary' : 'default'}>
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm bg-muted px-2 py-1 rounded">
                            {endpoint.endpoint}
                          </code>
                        </div>
                        <Badge variant={endpoint.status === 'Stable' ? 'default' : 'secondary'}>
                          {endpoint.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{endpoint.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="authentication" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Authentification OAuth 2.0</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">1. Obtenir votre clé API</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Créez un compte développeur pour recevoir vos identifiants API.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">2. Authentification</h4>
                      <div className="bg-muted p-4 rounded-lg">
                        <code className="text-sm">
                          Authorization: Bearer YOUR_API_KEY
                        </code>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="sdks" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {sdks.map((sdk, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Code className="h-5 w-5" />
                        <span>{sdk.language}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Installation</h4>
                          <div className="bg-muted p-3 rounded-lg">
                            <code className="text-sm">{sdk.package}</code>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => navigate('/documentation')}>
                          Voir la documentation
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-muted-foreground mb-6">
            Créez votre compte développeur et commencez à intégrer nos services en quelques minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-gradient" onClick={() => navigate('/auth')}>
              Créer un compte développeur
            </Button>
            <Button variant="outline" onClick={() => navigate('/examples')}>
              Voir des exemples de code
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default API;