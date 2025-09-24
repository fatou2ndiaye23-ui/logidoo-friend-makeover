import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UpcomingDepartures = () => {
  const navigate = useNavigate();
  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Prochains Départs
          </h2>
          <p className="text-muted-foreground text-lg">
            Découvrez nos prochains départs depuis votre région
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Import */}
          <Card className="border border-border hover:shadow-medium transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-6 rounded-sm overflow-hidden">
                  <img 
                    src="https://flagcdn.com/w40/us.png" 
                    alt="USA" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="text-lg">Importer au USA</CardTitle>
              </div>
            </CardHeader>
          </Card>

          {/* Export */}
          <Card className="border border-border hover:shadow-medium transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-6 rounded-sm overflow-hidden">
                  <img 
                    src="https://flagcdn.com/w40/us.png" 
                    alt="USA" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="text-lg">Exporter de USA</CardTitle>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* No Groupage Available */}
        <Card className="border border-border bg-muted/30">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                <Truck className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Aucun groupage disponible
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Actuellement, aucun groupage vers votre pays n'est disponible. 
                Pour obtenir un devis personnalisé, cliquez sur le bouton ci-dessous.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="btn-gradient"
                onClick={() => navigate('/quote')}
              >
                Demande de devis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => navigate('/departures')}
              >
                Voir tous les prochains départs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default UpcomingDepartures;