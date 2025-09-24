import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Eye, Lock, UserCheck } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Politique de confidentialité
            </h1>
            <p className="text-muted-foreground text-lg">
              Dernière mise à jour : 24 septembre 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Introduction</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  TERANGA LOGIX s'engage à protéger votre vie privée et vos données personnelles. 
                  Cette politique de confidentialité explique comment nous collectons, utilisons, 
                  stockons et protégeons vos informations personnelles lorsque vous utilisez nos services.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-primary" />
                  <span>Données collectées</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Informations personnelles</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Nom et prénom</li>
                    <li>Adresse email</li>
                    <li>Numéro de téléphone</li>
                    <li>Adresse postale</li>
                    <li>Informations sur les expéditions</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Données techniques</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Adresse IP</li>
                    <li>Type de navigateur</li>
                    <li>Pages visitées</li>
                    <li>Durée de la visite</li>
                    <li>Cookies et technologies similaires</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UserCheck className="h-5 w-5 text-primary" />
                  <span>Utilisation des données</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous utilisons vos données personnelles pour :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Fournir nos services de transport et logistique</li>
                  <li>Traiter vos demandes de devis</li>
                  <li>Suivre vos expéditions</li>
                  <li>Améliorer nos services</li>
                  <li>Vous contacter concernant vos commandes</li>
                  <li>Respecter nos obligations légales</li>
                  <li>Prévenir la fraude et assurer la sécurité</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-primary" />
                  <span>Protection des données</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Mesures de sécurité</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Chiffrement des données sensibles</li>
                    <li>Accès restreint aux données personnelles</li>
                    <li>Surveillance continue de nos systèmes</li>
                    <li>Sauvegardes sécurisées régulières</li>
                    <li>Formation du personnel sur la protection des données</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Partage des données</h3>
                  <p className="text-muted-foreground">
                    Nous ne vendons jamais vos données personnelles. Nous pouvons les partager 
                    uniquement avec nos partenaires de confiance nécessaires à la fourniture 
                    de nos services (transporteurs, douanes, etc.) et dans le strict respect 
                    de cette politique.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vos droits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Droit d'accès à vos données personnelles</li>
                  <li>Droit de rectification de vos données</li>
                  <li>Droit à l'effacement de vos données</li>
                  <li>Droit à la limitation du traitement</li>
                  <li>Droit à la portabilité des données</li>
                  <li>Droit d'opposition au traitement</li>
                  <li>Droit de retrait du consentement</li>
                </ul>
                
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Pour exercer vos droits, contactez-nous à : 
                    <span className="font-medium text-foreground"> privacy@terangalogix.com</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cookies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site :
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                  <li><strong>Cookies analytiques :</strong> Pour comprendre l'utilisation du site</li>
                  <li><strong>Cookies de préférences :</strong> Pour mémoriser vos choix</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Pour toute question concernant cette politique de confidentialité ou 
                  le traitement de vos données personnelles, vous pouvez nous contacter :
                </p>
                <div className="mt-4 space-y-2">
                  <p className="text-foreground">
                    <strong>Email :</strong> privacy@terangalogix.com
                  </p>
                  <p className="text-foreground">
                    <strong>Téléphone :</strong> +33 1 23 45 67 89
                  </p>
                  <p className="text-foreground">
                    <strong>Adresse :</strong> 123 Avenue de la Logistique, 75001 Paris, France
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

export default Privacy;