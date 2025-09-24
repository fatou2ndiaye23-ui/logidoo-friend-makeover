import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, AlertTriangle, Scale, Users } from 'lucide-react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Conditions d'utilisation
            </h1>
            <p className="text-muted-foreground text-lg">
              Dernière mise à jour : 24 septembre 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span>Acceptation des conditions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  En accédant et en utilisant les services de TERANGA LOGIX, vous acceptez 
                  d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces 
                  conditions, veuillez ne pas utiliser nos services.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Description des services</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  TERANGA LOGIX fournit des services de transport et de logistique incluant :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Transport aérien, maritime et terrestre</li>
                  <li>Suivi de colis en temps réel</li>
                  <li>Gestion des formalités douanières</li>
                  <li>Solutions logistiques personnalisées</li>
                  <li>Plateforme de demande de devis en ligne</li>
                  <li>Outils de gestion pour les entreprises</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Obligations de l'utilisateur</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Informations exactes</h3>
                  <p className="text-muted-foreground">
                    Vous vous engagez à fournir des informations exactes, complètes et à jour 
                    concernant vos expéditions et vos coordonnées.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Marchandises interdites</h3>
                  <p className="text-muted-foreground mb-2">
                    Il est strictement interdit d'expédier :
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Substances illégales ou dangereuses</li>
                    <li>Armes et munitions</li>
                    <li>Produits contrefaits</li>
                    <li>Matières périssables non autorisées</li>
                    <li>Objets de valeur non déclarés</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Utilisation du site</h3>
                  <p className="text-muted-foreground">
                    Vous vous engagez à utiliser notre site de manière légale et respectueuse, 
                    sans porter atteinte à son fonctionnement ou à la sécurité des données.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scale className="h-5 w-5 text-primary" />
                  <span>Responsabilités et limitations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Responsabilité de TERANGA LOGIX</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Nous nous efforçons de fournir des services de qualité</li>
                    <li>Nous respectons les délais convenus dans la mesure du possible</li>
                    <li>Nous assurons vos colis selon les conditions du contrat</li>
                    <li>Nous protégeons vos données personnelles</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Limitations de responsabilité</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Force majeure (grèves, catastrophes naturelles, etc.)</li>
                    <li>Retards dus aux autorités douanières</li>
                    <li>Dommages dus à un emballage inadéquat</li>
                    <li>Pertes résultant d'informations incorrectes</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Indemnisation</h3>
                  <p className="text-muted-foreground">
                    En cas de perte ou dommage, l'indemnisation est limitée à la valeur déclarée 
                    de la marchandise ou aux conditions de notre assurance, selon le type de service choisi.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tarification et paiement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Devis et tarifs</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Les devis sont valables 30 jours sauf mention contraire</li>
                    <li>Les tarifs peuvent inclure des frais supplémentaires (douane, taxes)</li>
                    <li>Les prix sont indiqués en euros TTC</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Modalités de paiement</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Paiement par carte bancaire, virement ou espèces</li>
                    <li>Paiement à la commande pour les nouveaux clients</li>
                    <li>Conditions de paiement spéciales pour les entreprises</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  <span>Propriété intellectuelle</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Tous les contenus de ce site (textes, images, logos, etc.) sont protégés par 
                  les droits d'auteur et appartiennent à TERANGA LOGIX. Toute reproduction sans 
                  autorisation expresse est interdite.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Résiliation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Nous nous réservons le droit de suspendre ou résilier votre accès à nos 
                  services en cas de violation de ces conditions d'utilisation.
                </p>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Motifs de résiliation</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Non-paiement des services</li>
                    <li>Fourniture d'informations fausses</li>
                    <li>Tentative d'expédition de marchandises interdites</li>
                    <li>Comportement frauduleux ou abusif</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Droit applicable et juridiction</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Ces conditions d'utilisation sont régies par le droit français. En cas de 
                  litige, les tribunaux de Paris seront seuls compétents, sauf dispositions 
                  légales contraires pour les consommateurs.
                </p>
                
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Pour toute question concernant ces conditions d'utilisation : 
                    <span className="font-medium text-foreground"> legal@terangalogix.com</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Terms;