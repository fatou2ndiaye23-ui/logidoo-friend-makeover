import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code, Book, Play, Download, ExternalLink, Copy } from 'lucide-react';

const Documentation = () => {
  const [copiedCode, setCopiedCode] = useState<string>('');

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const endpoints = [
    {
      method: 'GET',
      path: '/api/v1/quotes',
      description: 'Récupérer la liste des devis',
      auth: true
    },
    {
      method: 'POST',
      path: '/api/v1/quotes',
      description: 'Créer un nouveau devis',
      auth: false
    },
    {
      method: 'GET',
      path: '/api/v1/tracking/{id}',
      description: 'Suivre un colis',
      auth: false
    },
    {
      method: 'POST',
      path: '/api/v1/shipments',
      description: 'Créer un envoi',
      auth: true
    }
  ];

  const codeExamples = {
    javascript: `// Installation
npm install @teranga-logix/sdk

// Configuration
import { TerangaLogixClient } from '@teranga-logix/sdk';

const client = new TerangaLogixClient({
  apiKey: 'votre-cle-api',
  environment: 'production' // ou 'sandbox'
});

// Créer un devis
const quote = await client.quotes.create({
  departure: 'Dakar, Sénégal',
  destination: 'Paris, France',
  transportMode: 'aerial',
  weight: 25,
  dimensions: '50x30x20'
});

console.log('Devis créé:', quote);`,

    python: `# Installation
pip install teranga-logix

# Configuration
from teranga_logix import TerangaLogixClient

client = TerangaLogixClient(
    api_key='votre-cle-api',
    environment='production'  # ou 'sandbox'
)

# Créer un devis
quote = client.quotes.create({
    'departure': 'Dakar, Sénégal',
    'destination': 'Paris, France',
    'transport_mode': 'aerial',
    'weight': 25,
    'dimensions': '50x30x20'
})

print(f'Devis créé: {quote}')`,

    curl: `# Créer un devis
curl -X POST https://api.terangalogix.com/v1/quotes \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer votre-cle-api" \\
  -d '{
    "departure": "Dakar, Sénégal",
    "destination": "Paris, France",
    "transport_mode": "aerial",
    "weight": 25,
    "dimensions": "50x30x20",
    "contact_email": "client@example.com"
  }'

# Réponse
{
  "id": "quote_123456",
  "status": "pending",
  "estimated_price": 450.00,
  "currency": "EUR",
  "estimated_delivery": "2024-10-05"
}`
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Documentation API TERANGA LOGIX
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Intégrez facilement nos services de transport et logistique dans vos applications 
              avec notre API REST complète et nos SDKs.
            </p>
          </div>

          {/* Quick Start */}
          <section className="mb-12">
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Play className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">Démarrage rapide</h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-primary">1</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Obtenez votre clé API</h3>
                    <p className="text-sm text-muted-foreground">
                      Créez un compte développeur et générez vos clés d'accès
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-primary">2</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Installez le SDK</h3>
                    <p className="text-sm text-muted-foreground">
                      Utilisez nos bibliothèques officielles ou l'API REST
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-lg font-bold text-primary">3</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Première intégration</h3>
                    <p className="text-sm text-muted-foreground">
                      Créez votre premier devis en quelques lignes de code
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Documentation Tabs */}
          <Tabs defaultValue="endpoints" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
              <TabsTrigger value="examples">Exemples</TabsTrigger>
              <TabsTrigger value="sdks">SDKs</TabsTrigger>
              <TabsTrigger value="guides">Guides</TabsTrigger>
            </TabsList>
            
            <TabsContent value="endpoints" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Code className="h-5 w-5" />
                    <span>API Endpoints</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {endpoints.map((endpoint, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Badge 
                            variant={endpoint.method === 'GET' ? 'outline' : 'default'}
                            className={
                              endpoint.method === 'GET' 
                                ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' 
                                : 'bg-green-500/10 text-green-500 border-green-500/20'
                            }
                          >
                            {endpoint.method}
                          </Badge>
                          <code className="text-sm font-mono">{endpoint.path}</code>
                          <span className="text-muted-foreground">{endpoint.description}</span>
                        </div>
                        {endpoint.auth && (
                          <Badge variant="outline" className="text-xs">
                            Auth requis
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="examples" className="space-y-6">
              <Tabs defaultValue="javascript" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>
                
                {Object.entries(codeExamples).map(([lang, code]) => (
                  <TabsContent key={lang} value={lang}>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">Exemple {lang.charAt(0).toUpperCase() + lang.slice(1)}</CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(code, lang)}
                          className="text-xs"
                        >
                          {copiedCode === lang ? 'Copié!' : <><Copy className="h-3 w-3 mr-1" /> Copier</>}
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                          <code>{code}</code>
                        </pre>
                      </CardContent>
                    </Card>
                  </TabsContent>
                ))}
              </Tabs>
            </TabsContent>
            
            <TabsContent value="sdks" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">JavaScript SDK</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">
                      SDK officiel pour Node.js et navigateurs
                    </p>
                    <div className="space-y-2">
                      <code className="bg-muted px-2 py-1 rounded text-xs">
                        npm install @teranga-logix/sdk
                      </code>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-gradient">
                        <Download className="h-3 w-3 mr-1" />
                        Installer
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        GitHub
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Python SDK</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">
                      Bibliothèque Python pour intégration facile
                    </p>
                    <div className="space-y-2">
                      <code className="bg-muted px-2 py-1 rounded text-xs">
                        pip install teranga-logix
                      </code>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-gradient">
                        <Download className="h-3 w-3 mr-1" />
                        Installer
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        PyPI
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">PHP SDK</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">
                      Package Composer pour applications PHP
                    </p>
                    <div className="space-y-2">
                      <code className="bg-muted px-2 py-1 rounded text-xs">
                        composer require teranga-logix/sdk
                      </code>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-gradient">
                        <Download className="h-3 w-3 mr-1" />
                        Installer
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Packagist
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="guides" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Book className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Guide de démarrage</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      Apprenez les bases de l'API TERANGA LOGIX en 15 minutes
                    </p>
                    <Button variant="outline" size="sm">
                      Lire le guide
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Book className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Webhooks</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      Recevez des notifications en temps réel sur vos expéditions
                    </p>
                    <Button variant="outline" size="sm">
                      Configuration
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Book className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Authentification</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      Sécurisez vos intégrations avec nos méthodes d'authentification
                    </p>
                    <Button variant="outline" size="sm">
                      En savoir plus
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Book className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">Gestion d'erreurs</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      Apprenez à gérer les erreurs et les cas d'exception
                    </p>
                    <Button variant="outline" size="sm">
                      Voir les codes
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Support Section */}
          <section className="mt-16">
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Besoin d'aide avec l'intégration ?
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Notre équipe technique est là pour vous accompagner dans vos projets d'intégration. 
                  Contactez-nous pour un support personnalisé.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="btn-gradient" size="lg">
                    Contacter le support
                  </Button>
                  <Button variant="outline" size="lg">
                    Rejoindre la communauté
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Documentation;