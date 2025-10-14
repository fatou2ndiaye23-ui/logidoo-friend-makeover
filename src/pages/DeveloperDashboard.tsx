import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Code, Key, Globe, Zap, BookOpen, FileCode } from 'lucide-react';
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

  const quickLinks = [
    {
      title: "Explorer l'API",
      description: "Découvrez tous les endpoints disponibles",
      icon: Code,
      action: () => navigate('/developer/api'),
      color: "text-blue-500"
    },
    {
      title: "Documentation",
      description: "Guides et références complètes",
      icon: BookOpen,
      action: () => navigate('/developer/documentation'),
      color: "text-green-500"
    },
    {
      title: "Clés API",
      description: "Gérez vos clés d'authentification",
      icon: Key,
      action: () => navigate('/developer/api-keys'),
      color: "text-yellow-500"
    },
    {
      title: "Exemples",
      description: "Code samples et intégrations",
      icon: FileCode,
      action: () => navigate('/developer/exemples'),
      color: "text-purple-500"
    }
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

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <Code className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-muted-foreground text-sm">APIs disponibles</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex items-center p-6">
                  <Zap className="h-8 w-8 text-green-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">99.9%</p>
                    <p className="text-muted-foreground text-sm">Disponibilité</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center p-6">
                  <Globe className="h-8 w-8 text-blue-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">120ms</p>
                    <p className="text-muted-foreground text-sm">Temps de réponse</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center p-6">
                  <Key className="h-8 w-8 text-yellow-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">2</p>
                    <p className="text-muted-foreground text-sm">Clés API actives</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Démarrage rapide</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickLinks.map((link, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={link.action}>
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <link.icon className={`h-8 w-8 ${link.color}`} />
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{link.title}</h3>
                            <p className="text-muted-foreground text-sm">{link.description}</p>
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
                <CardTitle>Informations importantes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">URL de base de l'API</h3>
                  <code className="text-sm bg-white dark:bg-gray-900 px-3 py-2 rounded block">
                    https://api.terangalogix.com/v1
                  </code>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">Authentification</h3>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                    Toutes les requêtes nécessitent une clé API dans l'en-tête Authorization
                  </p>
                  <code className="text-sm bg-white dark:bg-gray-900 px-3 py-2 rounded block">
                    Authorization: Bearer YOUR_API_KEY
                  </code>
                </div>

                <div className="flex gap-4">
                  <Button onClick={() => navigate('/developer/api')} className="flex-1">
                    Explorer l'API
                  </Button>
                  <Button onClick={() => navigate('/developer/documentation')} variant="outline" className="flex-1">
                    Voir la documentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default DeveloperDashboard;