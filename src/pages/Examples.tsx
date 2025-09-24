import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code2, Download, ExternalLink, Copy, Star, GitBranch } from 'lucide-react';

const Examples = () => {
  const [copiedCode, setCopiedCode] = useState<string>('');

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const examples = {
    web: [
      {
        title: "Calculateur de Prix",
        description: "Interface web pour calculer automatiquement les coûts de transport",
        tech: ["React", "TypeScript", "API"],
        code: `import { TerangaLogixClient } from '@teranga-logix/sdk';

const PriceCalculator = () => {
  const [quote, setQuote] = useState(null);
  const client = new TerangaLogixClient({ apiKey: 'YOUR_API_KEY' });
  
  const calculatePrice = async (formData) => {
    try {
      const result = await client.quotes.create({
        departure: formData.departure,
        destination: formData.destination,
        weight: formData.weight,
        transportMode: formData.mode
      });
      setQuote(result);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  return (
    <div className="price-calculator">
      {/* Your form UI here */}
      {quote && (
        <div className="quote-result">
          <h3>Devis: {quote.estimatedPrice}€</h3>
          <p>Délai: {quote.estimatedDelivery}</p>
        </div>
      )}
    </div>
  );
};`,
        demo: "https://demo.terangalogix.com/calculator",
        github: "https://github.com/teranga-logix/examples/calculator"
      },
      {
        title: "Suivi de Colis",
        description: "Widget de suivi en temps réel pour vos clients",
        tech: ["JavaScript", "WebSocket", "API"],
        code: `class TrackingWidget {
  constructor(containerId, apiKey) {
    this.container = document.getElementById(containerId);
    this.client = new TerangaLogixClient({ apiKey });
    this.setupWebSocket();
  }
  
  async track(trackingNumber) {
    try {
      const tracking = await this.client.tracking.get(trackingNumber);
      this.renderTracking(tracking);
      
      // S'abonner aux mises à jour en temps réel
      this.subscribeToUpdates(trackingNumber);
    } catch (error) {
      this.renderError('Numéro de suivi introuvable');
    }
  }
  
  setupWebSocket() {
    this.ws = new WebSocket('wss://api.terangalogix.com/tracking');
    this.ws.onmessage = (event) => {
      const update = JSON.parse(event.data);
      this.updateTrackingInfo(update);
    };
  }
  
  renderTracking(data) {
    this.container.innerHTML = \`
      <div class="tracking-info">
        <h3>Colis #\${data.trackingNumber}</h3>
        <div class="status \${data.status}">\${data.statusText}</div>
        <div class="location">\${data.currentLocation}</div>
        <div class="timeline">
          \${data.events.map(event => \`
            <div class="event">
              <span class="date">\${event.date}</span>
              <span class="description">\${event.description}</span>
            </div>
          \`).join('')}
        </div>
      </div>
    \`;
  }
}

// Utilisation
const widget = new TrackingWidget('tracking-container', 'YOUR_API_KEY');
widget.track('TL123456789');`,
        demo: "https://demo.terangalogix.com/tracking",
        github: "https://github.com/teranga-logix/examples/tracking-widget"
      }
    ],
    mobile: [
      {
        title: "App Mobile React Native",
        description: "Application mobile complète pour la gestion des expéditions",
        tech: ["React Native", "Expo", "TypeScript"],
        code: `import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { TerangaLogixClient } from '@teranga-logix/react-native-sdk';

const ShipmentListScreen = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const client = new TerangaLogixClient({
    apiKey: 'YOUR_API_KEY',
    environment: 'production'
  });
  
  useEffect(() => {
    loadShipments();
  }, []);
  
  const loadShipments = async () => {
    try {
      const data = await client.shipments.list({
        status: 'active',
        limit: 20
      });
      setShipments(data.results);
    } catch (error) {
      console.error('Error loading shipments:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const renderShipment = ({ item }) => (
    <View style={styles.shipmentCard}>
      <Text style={styles.trackingNumber}>#{item.trackingNumber}</Text>
      <Text style={styles.route}>
        {item.departure} → {item.destination}
      </Text>
      <View style={styles.statusContainer}>
        <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
          {item.statusText}
        </Text>
        <Text style={styles.eta}>ETA: {item.estimatedDelivery}</Text>
      </View>
    </View>
  );
  
  return (
    <View style={styles.container}>
      <FlatList
        data={shipments}
        renderItem={renderShipment}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        onRefresh={loadShipments}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  shipmentCard: {
    backgroundColor: 'white',
    margin: 10,
    padding: 15,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  // ... autres styles
});`,
        demo: "https://expo.dev/@terangalogix/mobile-app",
        github: "https://github.com/teranga-logix/examples/mobile-app"
      }
    ],
    backend: [
      {
        title: "Webhook Handler Node.js",
        description: "Serveur Node.js pour gérer les webhooks TERANGA LOGIX",
        tech: ["Node.js", "Express", "TypeScript"],
        code: `import express from 'express';
import crypto from 'crypto';
import { TerangaLogixWebhook } from '@teranga-logix/webhook-sdk';

const app = express();
app.use(express.raw({ type: 'application/json' }));

const webhookSecret = process.env.TERANGA_WEBHOOK_SECRET;

// Middleware de vérification de signature
const verifyWebhookSignature = (req, res, next) => {
  const signature = req.headers['x-teranga-signature'];
  const payload = req.body;
  
  const expectedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(payload)
    .digest('hex');
  
  if (signature !== \`sha256=\${expectedSignature}\`) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  next();
};

// Gestionnaire principal des webhooks
app.post('/webhooks/teranga', verifyWebhookSignature, async (req, res) => {
  try {
    const event = JSON.parse(req.body);
    
    switch (event.type) {
      case 'shipment.status_updated':
        await handleShipmentStatusUpdate(event.data);
        break;
        
      case 'shipment.delivered':
        await handleShipmentDelivery(event.data);
        break;
        
      case 'quote.approved':
        await handleQuoteApproval(event.data);
        break;
        
      default:
        console.log(\`Unhandled event type: \${event.type}\`);
    }
    
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

async function handleShipmentStatusUpdate(shipment) {
  console.log(\`Shipment \${shipment.trackingNumber} status: \${shipment.status}\`);
  
  // Mettre à jour votre base de données
  await updateShipmentInDatabase(shipment);
  
  // Notifier le client
  await sendNotificationToCustomer(shipment);
}

async function handleShipmentDelivery(shipment) {
  console.log(\`Shipment \${shipment.trackingNumber} delivered!\`);
  
  // Marquer comme livré
  await markAsDelivered(shipment.id);
  
  // Envoyer email de confirmation
  await sendDeliveryConfirmation(shipment);
}

app.listen(3000, () => {
  console.log('Webhook server running on port 3000');
});`,
        demo: null,
        github: "https://github.com/teranga-logix/examples/webhook-handler"
      },
      {
        title: "Intégration E-commerce",
        description: "Plugin pour synchroniser automatiquement les commandes",
        tech: ["Python", "Django", "Celery"],
        code: `from teranga_logix import TerangaLogixClient
from django.conf import settings
from celery import shared_task
import logging

logger = logging.getLogger(__name__)

class TerangaLogixIntegration:
    def __init__(self):
        self.client = TerangaLogixClient(
            api_key=settings.TERANGA_API_KEY,
            environment=settings.TERANGA_ENVIRONMENT
        )
    
    def create_shipment_from_order(self, order):
        """Créer un envoi à partir d'une commande e-commerce"""
        try:
            shipment_data = {
                'departure': {
                    'address': order.store_address,
                    'contact': order.store_contact
                },
                'destination': {
                    'address': order.shipping_address,
                    'contact': order.customer_contact
                },
                'packages': [{
                    'weight': item.weight,
                    'dimensions': {
                        'length': item.length,
                        'width': item.width,
                        'height': item.height
                    },
                    'description': item.description,
                    'value': item.value
                } for item in order.items.all()],
                'transport_mode': self.get_transport_mode(order),
                'service_level': order.shipping_method,
                'reference': order.order_number
            }
            
            shipment = self.client.shipments.create(shipment_data)
            
            # Sauvegarder l'ID TERANGA LOGIX
            order.teranga_shipment_id = shipment.id
            order.tracking_number = shipment.tracking_number
            order.save()
            
            logger.info(f"Shipment created for order {order.id}: {shipment.id}")
            return shipment
            
        except Exception as e:
            logger.error(f"Failed to create shipment for order {order.id}: {str(e)}")
            raise
    
    def get_transport_mode(self, order):
        """Déterminer le mode de transport basé sur la destination"""
        if order.shipping_country in ['SN', 'ML', 'BF', 'CI']:
            return 'terrestrial'
        elif order.shipping_country in ['FR', 'ES', 'IT']:
            return 'maritime'
        else:
            return 'aerial'

@shared_task
def sync_order_with_teranga(order_id):
    """Tâche Celery pour synchroniser une commande"""
    from .models import Order
    
    try:
        order = Order.objects.get(id=order_id)
        integration = TerangaLogixIntegration()
        shipment = integration.create_shipment_from_order(order)
        
        # Envoyer notification au client
        send_tracking_info_to_customer.delay(order_id, shipment.tracking_number)
        
    except Order.DoesNotExist:
        logger.error(f"Order {order_id} not found")
    except Exception as e:
        logger.error(f"Failed to sync order {order_id}: {str(e)}")

# Signal Django pour automatiser la création d'envois
from django.db.models.signals import post_save
from django.dispatch import receiver

@receiver(post_save, sender=Order)
def create_shipment_on_order_paid(sender, instance, created, **kwargs):
    if instance.status == 'paid' and not instance.teranga_shipment_id:
        sync_order_with_teranga.delay(instance.id)`,
        demo: null,
        github: "https://github.com/teranga-logix/examples/ecommerce-integration"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Exemples de Code
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Découvrez des exemples concrets d'intégration de l'API TERANGA LOGIX 
              dans différents environnements et technologies.
            </p>
          </div>

          <Tabs defaultValue="web" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="web">Applications Web</TabsTrigger>
              <TabsTrigger value="mobile">Applications Mobile</TabsTrigger>
              <TabsTrigger value="backend">Intégrations Backend</TabsTrigger>
            </TabsList>
            
            {Object.entries(examples).map(([category, categoryExamples]) => (
              <TabsContent key={category} value={category} className="space-y-6">
                <div className="grid gap-6">
                  {categoryExamples.map((example, index) => (
                    <Card key={index} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="flex items-center space-x-2 text-xl mb-2">
                              <Code2 className="h-5 w-5 text-primary" />
                              <span>{example.title}</span>
                            </CardTitle>
                            <p className="text-muted-foreground mb-3">{example.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {example.tech.map((tech, techIndex) => (
                                <Badge key={techIndex} variant="outline">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(example.code, `${category}-${index}`)}
                            >
                              {copiedCode === `${category}-${index}` ? 'Copié!' : <><Copy className="h-3 w-3 mr-1" /> Copier</>}
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-muted/50 rounded-lg p-4 overflow-x-auto">
                          <pre className="text-sm">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                        
                        <div className="flex space-x-3">
                          {example.demo && (
                            <Button size="sm" className="btn-gradient">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Voir la démo
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            <GitBranch className="h-3 w-3 mr-1" />
                            Code source
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3 mr-1" />
                            Télécharger
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* Additional Resources */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              Ressources supplémentaires
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Star className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Templates Starter</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Projets pré-configurés pour démarrer rapidement
                  </p>
                  <Button variant="outline" size="sm">Voir les templates</Button>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Code2 className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Sandbox</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Testez l'API en ligne sans installation
                  </p>
                  <Button variant="outline" size="sm">Accéder au sandbox</Button>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <GitBranch className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">GitHub</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Tous nos exemples sur GitHub
                  </p>
                  <Button variant="outline" size="sm">Voir le repo</Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Community CTA */}
          <section className="mt-16">
            <Card className="bg-gradient-subtle">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Contribuez à nos exemples
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Vous avez créé quelque chose d'intéressant avec notre API ? 
                  Partagez-le avec la communauté et aidez d'autres développeurs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="btn-gradient" size="lg">
                    Soumettre un exemple
                  </Button>
                  <Button variant="outline" size="lg">
                    Rejoindre Discord
                  </Button>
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

export default Examples;