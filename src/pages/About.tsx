import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Award, Globe, Truck, TrendingUp, Heart, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();
  const stats = [
    { number: "10K+", label: "Clients satisfaits", icon: Users },
    { number: "50+", label: "Pays desservis", icon: Globe },
    { number: "1M+", label: "Colis livrés", icon: Truck },
    { number: "99.8%", label: "Taux de satisfaction", icon: Award }
  ];

  const values = [
    {
      icon: Heart,
      title: "Excellence",
      description: "Nous nous engageons à fournir un service de qualité supérieure à chacun de nos clients."
    },
    {
      icon: Shield,
      title: "Fiabilité",
      description: "La sécurité et la ponctualité de vos envois sont nos priorités absolues."
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Nous investissons constamment dans les dernières technologies logistiques."
    },
    {
      icon: Users,
      title: "Partenariat",
      description: "Nous construisons des relations durables basées sur la confiance mutuelle."
    }
  ];

  const team = [
    {
      name: "Marie Dupont",
      role: "CEO & Fondatrice",
      experience: "15 ans d'expérience en logistique internationale"
    },
    {
      name: "Jean Martin",
      role: "Directeur Technique",
      experience: "Expert en solutions digitales pour le transport"
    },
    {
      name: "Sophie Bernard",
      role: "Directrice Commerciale",
      experience: "Spécialiste en développement commercial B2B"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-foreground mb-4">À propos de TERANGA LOGIX</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Depuis 2015, nous révolutionnons le secteur de la logistique en Afrique avec des solutions 
            innovantes et un service client exceptionnel.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <div className="bg-card rounded-lg p-8 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Notre Mission</h2>
              <p className="text-muted-foreground mb-6">
                Connecter l'Afrique au monde en facilitant les échanges commerciaux grâce à des solutions 
                logistiques modernes, fiables et accessibles. Nous croyons en un continent où chaque 
                entrepreneur peut développer son business sans contraintes logistiques.
              </p>
              <Badge variant="secondary" className="mb-4">Teranga Logix</Badge>
              <p className="text-sm text-muted-foreground">
                "Teranga" signifie hospitalité en wolof - notre engagement envers chaque partenaire.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-8 text-center">
              <Globe className="h-24 w-24 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Vision 2030</h3>
              <p className="text-sm text-muted-foreground">
                Devenir le leader de la logistique digitale en Afrique de l'Ouest
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Nos Valeurs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <value.icon className="h-12 w-12 text-primary mx-auto" />
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Notre Équipe</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge variant="outline">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription>{member.experience}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Rejoignez notre aventure
          </h2>
          <p className="text-muted-foreground mb-6">
            Nous recrutons des talents passionnés pour transformer la logistique africaine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-gradient" onClick={() => navigate('/jobs')}>
              Voir nos offres d'emploi
            </Button>
            <Button variant="outline" onClick={() => navigate('/partnership')}>
              Devenir partenaire
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;