import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gift, Calendar, Percent, Clock, Tag } from 'lucide-react';

export const ClientPromotions = () => {
  // Données d'exemple
  const promotions = [
    {
      id: '1',
      title: 'Réduction de 20% sur vos envois vers l\'Afrique',
      description: 'Profitez de 20% de réduction sur tous vos envois vers les destinations africaines. Offre valable pour les colis jusqu\'à 50kg.',
      discount: '20%',
      code: 'AFRIQUE20',
      validUntil: '2024-02-28',
      minAmount: '100€',
      isActive: true
    },
    {
      id: '2',
      title: 'Livraison express gratuite',
      description: 'Pour toute commande supérieure à 200€, bénéficiez de la livraison express gratuitement.',
      discount: 'Livraison gratuite',
      code: 'EXPRESS200',
      validUntil: '2024-03-15',
      minAmount: '200€',
      isActive: true
    },
    {
      id: '3',
      title: 'Fidélité: 10% sur votre 5ème envoi',
      description: 'Récompense de fidélité! Obtenez 10% de réduction sur votre cinquième envoi du mois.',
      discount: '10%',
      code: 'FIDELITE10',
      validUntil: '2024-12-31',
      minAmount: 'Aucun',
      isActive: true
    },
    {
      id: '4',
      title: 'Offre groupée: -15% dès 3 colis',
      description: 'Économisez 15% lorsque vous envoyez 3 colis ou plus dans une même commande.',
      discount: '15%',
      code: 'GROUPE15',
      validUntil: '2024-02-20',
      minAmount: 'Aucun',
      isActive: true
    },
    {
      id: '5',
      title: 'Nouveau client: -25% sur le premier envoi',
      description: 'Bienvenue! Profitez de 25% de réduction sur votre tout premier envoi avec nous.',
      discount: '25%',
      code: 'BIENVENUE25',
      validUntil: '2024-06-30',
      minAmount: 'Aucun',
      isActive: false
    }
  ];

  const activePromotions = promotions.filter(p => p.isActive);
  const expiredPromotions = promotions.filter(p => !p.isActive);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    // Vous pouvez ajouter un toast ici
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Promotions</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <Gift className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{activePromotions.length}</p>
                    <p className="text-sm text-muted-foreground">Offres actives</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Percent className="h-8 w-8 text-green-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">150€</p>
                    <p className="text-sm text-muted-foreground">Économies potentielles</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Tag className="h-8 w-8 text-blue-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">Codes utilisés ce mois</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Active Promotions */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Offres en cours</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activePromotions.map((promo) => (
                  <Card key={promo.id} className="border-2 border-primary/20">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge className="bg-green-500">Actif</Badge>
                        <Badge variant="outline" className="text-lg font-bold">
                          {promo.discount}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{promo.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {promo.description}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Valide jusqu'au {new Date(promo.validUntil).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Tag className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Montant minimum: {promo.minAmount}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 p-3 bg-accent rounded-lg mb-4">
                        <span className="text-sm font-medium flex-1">Code: </span>
                        <code className="font-mono font-bold text-primary">{promo.code}</code>
                      </div>
                      
                      <Button 
                        className="w-full" 
                        onClick={() => copyToClipboard(promo.code)}
                      >
                        Copier le code
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Expired Promotions */}
            {expiredPromotions.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Offres expirées</h3>
                <div className="space-y-4">
                  {expiredPromotions.map((promo) => (
                    <Card key={promo.id} className="opacity-60">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">Expiré</Badge>
                              <h4 className="font-semibold">{promo.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {promo.description}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-lg font-bold">
                            {promo.discount}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
