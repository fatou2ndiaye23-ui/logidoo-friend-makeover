import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Handshake, Globe, TrendingUp, Users, Shield, Zap } from 'lucide-react';

const Partnership = () => {
  const partnershipTypes = [
    {
      id: 1,
      title: "Partenaire Transport",
      icon: TrendingUp,
      description: "Intégrez notre réseau de transporteurs certifiés",
      benefits: [
        "Accès à notre plateforme de gestion",
        "Formation aux standards TERANGA LOGIX",
        "Support commercial et technique",
        "Rémunération compétitive"
      ],
      requirements: [
        "Flotte de véhicules certifiée",
        "Assurance responsabilité civile",
        "Personnel formé et qualifié",
        "Respect des délais et qualité"
      ]
    },
    {
      id: 2,
      title: "Partenaire Technologique",
      icon: Zap,
      description: "Collaborez sur l'innovation logistique",
      benefits: [
        "Accès à nos APIs",
        "Co-développement de solutions",
        "Partage de la propriété intellectuelle",
        "Accès au marché africain"
      ],
      requirements: [
        "Expertise technique prouvée",
        "Solutions innovantes",
        "Capacité de déploiement",
        "Vision partagée"
      ]
    },
    {
      id: 3,
      title: "Partenaire Commercial",
      icon: Users,
      description: "Développez votre activité avec nos services",
      benefits: [
        "Commissions attractives",
        "Support marketing",
        "Formation produits",
        "Outils de vente dédiés"
      ],
      requirements: [
        "Réseau commercial établi",
        "Connaissance du marché",
        "Engagement sur les objectifs",
        "Respect de la marque"
      ]
    },
    {
      id: 4,
      title: "Partenaire Institutionnel",
      icon: Shield,
      description: "Partenariats avec les organismes publics",
      benefits: [
        "Projets d'envergure",
        "Impact sociétal",
        "Stabilité contractuelle",
        "Développement durable"
      ],
      requirements: [
        "Agrément officiel",
        "Références institutionnelles",
        "Conformité réglementaire",
        "Transparence financière"
      ]
    }
  ];

  const advantages = [
    {
      icon: Globe,
      title: "Réseau International",
      description: "Accédez à notre réseau mondial avec une forte présence en Afrique"
    },
    {
      icon: TrendingUp,
      title: "Croissance Partagée",
      description: "Bénéficiez de notre croissance rapide et de notre expansion continue"
    },
    {
      icon: Shield,
      title: "Sécurité & Fiabilité",
      description: "Profitez de nos standards de qualité et de nos garanties"
    },
    {
      icon: Zap,
      title: "Innovation Continue",
      description: "Participez à la révolution numérique de la logistique"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Devenir Partenaire TERANGA LOGIX
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Rejoignez notre écosystème de partenaires et participez à la transformation 
              de la logistique en Afrique et dans le monde. Ensemble, construisons l'avenir du transport.
            </p>
          </div>

          {/* Hero Section */}
          <section className="mb-16">
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8 text-center">
                <Handshake className="h-16 w-16 text-primary mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Pourquoi devenir partenaire ?
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                  TERANGA LOGIX révolutionne la logistique africaine. En devenant notre partenaire, 
                  vous participez à cette transformation tout en développant votre propre activité.
                </p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                  {advantages.map((advantage, index) => {
                    const IconComponent = advantage.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">{advantage.title}</h3>
                        <p className="text-sm text-muted-foreground">{advantage.description}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Partnership Types */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Types de Partenariats
            </h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {partnershipTypes.map((partnership) => {
                const IconComponent = partnership.icon;
                return (
                  <Card key={partnership.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <IconComponent className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle>{partnership.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground">{partnership.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center">
                          <Badge variant="outline" className="mr-2">Avantages</Badge>
                        </h4>
                        <ul className="space-y-2">
                          {partnership.benefits.map((benefit, index) => (
                            <li key={index} className="text-muted-foreground text-sm flex items-start">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center">
                          <Badge variant="outline" className="mr-2">Prérequis</Badge>
                        </h4>
                        <ul className="space-y-2">
                          {partnership.requirements.map((requirement, index) => (
                            <li key={index} className="text-muted-foreground text-sm flex items-start">
                              <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              {requirement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button className="w-full btn-gradient">
                        Candidater pour ce partenariat
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Process */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Comment devenir partenaire ?
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    1
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Candidature</h3>
                  <p className="text-sm text-muted-foreground">
                    Soumettez votre dossier de candidature avec vos références
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    2
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Évaluation</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe évalue votre profil et votre compatibilité
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    3
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Négociation</h3>
                  <p className="text-sm text-muted-foreground">
                    Définition des termes du partenariat et signature
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    4
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Intégration</h3>
                  <p className="text-sm text-muted-foreground">
                    Formation, outils et lancement de la collaboration
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA */}
          <section>
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Prêt à rejoindre notre réseau ?
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Contactez notre équipe partenariats pour discuter des opportunités 
                  de collaboration qui correspondent à votre profil et vos objectifs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="btn-gradient" size="lg">
                    Déposer une candidature
                  </Button>
                  <Button variant="outline" size="lg">
                    Télécharger la brochure
                  </Button>
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="text-sm text-muted-foreground">
                    Questions ? Contactez notre équipe partenariats : 
                    <span className="font-medium text-foreground"> partnerships@terangalogix.com</span>
                  </p>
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

export default Partnership;