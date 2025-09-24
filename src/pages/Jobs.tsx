import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Users, Briefcase, Heart, TrendingUp } from 'lucide-react';

const Jobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Responsable Logistique",
      department: "Operations",
      location: "Paris, France",
      type: "CDI",
      experience: "3-5 ans",
      description: "Nous recherchons un responsable logistique expérimenté pour optimiser nos opérations de transport.",
      requirements: [
        "Diplôme en logistique ou équivalent",
        "Expérience en gestion d'équipe",
        "Maîtrise des outils WMS/TMS",
        "Anglais courant"
      ]
    },
    {
      id: 2,
      title: "Développeur Full Stack",
      department: "Tech",
      location: "Remote / Paris",
      type: "CDI",
      experience: "2-4 ans",
      description: "Rejoignez notre équipe tech pour développer les outils numériques qui révolutionnent la logistique.",
      requirements: [
        "React, Node.js, TypeScript",
        "Expérience avec les APIs REST",
        "Connaissance des bases de données",
        "Passion pour l'innovation"
      ]
    },
    {
      id: 3,
      title: "Commercial Export",
      department: "Ventes",
      location: "Dakar, Sénégal",
      type: "CDI",
      experience: "1-3 ans",
      description: "Développez notre portefeuille client dans la région Afrique de l'Ouest.",
      requirements: [
        "Formation commerciale",
        "Connaissance du marché africain",
        "Excellente communication",
        "Mobilité géographique"
      ]
    },
    {
      id: 4,
      title: "Chauffeur-Livreur",
      department: "Transport",
      location: "Lyon, France",
      type: "CDI",
      experience: "Débutant accepté",
      description: "Assurez les livraisons locales et régionales avec notre flotte moderne.",
      requirements: [
        "Permis de conduire valide",
        "Casier judiciaire vierge",
        "Sens du service client",
        "Disponibilité flexible"
      ]
    },
    {
      id: 5,
      title: "Coordinateur Douanes",
      department: "Import/Export",
      location: "Marseille, France",
      type: "CDD - 12 mois",
      experience: "2-5 ans",
      description: "Gérez les formalités douanières pour nos expéditions internationales.",
      requirements: [
        "Expérience en transit douanier",
        "Connaissance INCOTERMS",
        "Relation avec les administrations",
        "Rigueur et organisation"
      ]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Bien-être au travail",
      description: "Mutuelle premium, télétravail flexible, espaces détente"
    },
    {
      icon: TrendingUp,
      title: "Évolution de carrière",
      description: "Formation continue, mobilité interne, plans de développement"
    },
    {
      icon: Users,
      title: "Équipe multiculturelle",
      description: "Environnement international, diversité, esprit d'équipe"
    },
    {
      icon: Briefcase,
      title: "Projets innovants",
      description: "Technologies de pointe, défis stimulants, impact réel"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Rejoignez TERANGA LOGIX
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Participez à la révolution de la logistique africaine et mondiale. 
              Découvrez nos opportunités de carrière dans un environnement dynamique et international.
            </p>
          </div>

          {/* Why Join Us */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Pourquoi nous rejoindre ?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <Card key={index} className="text-center">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Job Listings */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-8">Postes ouverts</h2>
            <div className="space-y-6">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="outline">{job.department}</Badge>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {job.experience}
                          </div>
                        </div>
                      </div>
                      <Button className="btn-gradient mt-4 md:mt-0">
                        Postuler
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Profil recherché :</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {job.requirements.map((requirement, index) => (
                          <li key={index}>{requirement}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="mt-16">
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Vous ne trouvez pas le poste qui vous correspond ?
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Nous sommes toujours à la recherche de talents exceptionnels. 
                  Envoyez-nous votre candidature spontanée et nous vous recontacterons 
                  dès qu'une opportunité correspondant à votre profil se présente.
                </p>
                <Button className="btn-gradient" size="lg">
                  Candidature spontanée
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Jobs;