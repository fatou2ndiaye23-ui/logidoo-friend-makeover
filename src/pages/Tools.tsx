import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, Truck, MapPin, Clock, Package, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Tools = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleToolClick = (toolName: string) => {
    toast({
      title: `${toolName} - Bientôt disponible`,
      description: "Cette fonctionnalité sera disponible dans une prochaine mise à jour.",
    });
  };
  const tools = [
    {
      icon: Calculator,
      title: "Calculateur de coûts",
      description: "Estimez les coûts de transport pour vos envois",
      action: "Calculer",
      color: "text-blue-600"
    },
    {
      icon: MapPin,
      title: "Localisation en temps réel",
      description: "Suivez vos colis et véhicules en temps réel",
      action: "Localiser",
      color: "text-green-600"
    },
    {
      icon: Clock,
      title: "Planificateur de livraisons",
      description: "Optimisez vos itinéraires et horaires",
      action: "Planifier",
      color: "text-purple-600"
    },
    {
      icon: Package,
      title: "Gestionnaire d'inventaire",
      description: "Gérez vos stocks et entrepôts",
      action: "Gérer",
      color: "text-orange-600"
    },
    {
      icon: Truck,
      title: "Optimiseur de flotte",
      description: "Maximisez l'efficacité de votre flotte",
      action: "Optimiser",
      color: "text-red-600"
    },
    {
      icon: Users,
      title: "Portail client",
      description: "Interface dédiée pour vos clients",
      action: "Accéder",
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Outils TERANGA LOGIX</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez notre suite d'outils conçus pour optimiser vos opérations logistiques 
            et améliorer l'efficacité de vos transports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {tools.map((tool, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <tool.icon className={`h-8 w-8 ${tool.color}`} />
                  <CardTitle className="text-xl">{tool.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  {tool.description}
                </CardDescription>
                <Button variant="outline" className="w-full" onClick={() => handleToolClick(tool.title)}>
                  {tool.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Besoin d'un outil personnalisé ?
          </h2>
          <p className="text-muted-foreground mb-6">
            Notre équipe peut développer des solutions sur mesure pour répondre à vos besoins spécifiques.
          </p>
          <Button className="btn-gradient" onClick={() => navigate('/contact')}>
            Contactez nos experts
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tools;