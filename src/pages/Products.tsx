import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plane, Ship, Truck, Package2, Zap, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Products = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLearnMore = (productName: string) => {
    toast({
      title: `${productName} - En savoir plus`,
      description: "Contactez-nous pour plus d'informations sur ce produit.",
    });
  };
  const products = [
    {
      icon: Plane,
      title: "Teranga Air",
      description: "Solution complète pour le transport aérien de marchandises",
      features: ["Suivi en temps réel", "Assurance incluse", "Livraison express", "Réseau mondial"],
      badge: "Populaire",
      badgeColor: "bg-blue-500"
    },
    {
      icon: Ship,
      title: "Teranga Sea",
      description: "Transport maritime économique pour vos gros volumes",
      features: ["Conteneurs FCL/LCL", "Dédouanement", "Transport multi-modal", "Économique"],
      badge: "Économique",
      badgeColor: "bg-green-500"
    },
    {
      icon: Truck,
      title: "Teranga Road",
      description: "Transport terrestre flexible et rapide",
      features: ["Livraison J+1", "Réseau européen", "Véhicules adaptés", "Flexibilité"],
      badge: "Rapide",
      badgeColor: "bg-orange-500"
    },
    {
      icon: Package2,
      title: "Teranga Express",
      description: "Service de livraison ultra-rapide pour vos urgences",
      features: ["Livraison same-day", "Suivi GPS", "Service 24/7", "Garantie horaire"],
      badge: "Premium",
      badgeColor: "bg-purple-500"
    },
    {
      icon: Zap,
      title: "Teranga Connect",
      description: "Plateforme digitale pour gérer tous vos envois",
      features: ["Tableau de bord", "API intégration", "Rapports détaillés", "Multi-utilisateurs"],
      badge: "Digital",
      badgeColor: "bg-cyan-500"
    },
    {
      icon: Shield,
      title: "Teranga Secure",
      description: "Transport sécurisé pour vos marchandises sensibles",
      features: ["Transport blindé", "Assurance premium", "Traçabilité totale", "Équipe spécialisée"],
      badge: "Sécurisé",
      badgeColor: "bg-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Nos Produits</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez notre gamme complète de solutions logistiques adaptées à tous vos besoins de transport.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow relative">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <product.icon className="h-8 w-8 text-primary" />
                    <CardTitle className="text-xl">{product.title}</CardTitle>
                  </div>
                  <Badge className={`${product.badgeColor} text-white`}>
                    {product.badge}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  {product.description}
                </CardDescription>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" onClick={() => handleLearnMore(product.title)}>
                  En savoir plus
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Besoin d'une solution sur mesure ?
          </h2>
          <p className="text-muted-foreground mb-6">
            Nos experts analysent vos besoins et créent la solution logistique parfaite pour votre entreprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-gradient" onClick={() => navigate('/quote')}>
              Demander un devis
            </Button>
            <Button variant="outline" onClick={() => navigate('/contact')}>
              Parler à un expert
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Products;