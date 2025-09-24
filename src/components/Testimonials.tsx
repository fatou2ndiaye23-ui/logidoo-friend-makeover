import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "Le suivi en temps réel est fantastique ! C'est motivant de voir chaque colis progresser jour après jour. La plateforme allie simplicité et fiabilité à la perfection.",
    author: {
      name: "Aïssatou Diop",
      role: "Client satisfait",
      initials: "AD"
    }
  },
  {
    id: 2,
    content: "La traçabilité des livraisons est exceptionnelle. Voir l'avancée de nos envois en direct booste notre productivité. Une solution logistique vraiment innovante et robuste.",
    author: {
      name: "Youssef El Fassi",
      role: "Client satisfait", 
      initials: "YF"
    }
  },
  {
    id: 3,
    content: "Interface intuitive et service client réactif. TERANGA LOGIX a transformé notre gestion logistique. Les tarifs sont compétitifs et la plateforme très fiable.",
    author: {
      name: "Marie Kouadio",
      role: "Directrice Logistique",
      initials: "MK"
    }
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Témoignages
          </h2>
          <p className="text-muted-foreground text-lg">
            Ce que nos clients disent de nous
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="testimonial-card">
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="h-4 w-4 fill-primary text-primary" 
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {testimonial.author.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.author.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.author.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;