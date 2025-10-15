import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Bell, Mail, Globe, Moon, Sun, Smartphone, Shield, Download } from 'lucide-react';

export const ClientParametres = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    orderUpdates: true,
    promotions: true,
    newsletter: false
  });

  const [preferences, setPreferences] = useState({
    language: 'fr',
    theme: 'system',
    currency: 'EUR'
  });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Paramètres</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-6">
              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notifications
                  </CardTitle>
                  <CardDescription>
                    Gérez vos préférences de notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Canaux de notification</h4>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="email-notif">Notifications par email</Label>
                      </div>
                      <Switch
                        id="email-notif"
                        checked={notifications.email}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, email: checked})
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="sms-notif">Notifications par SMS</Label>
                      </div>
                      <Switch
                        id="sms-notif"
                        checked={notifications.sms}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, sms: checked})
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                        <Label htmlFor="push-notif">Notifications push</Label>
                      </div>
                      <Switch
                        id="push-notif"
                        checked={notifications.push}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, push: checked})
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium">Types de notifications</h4>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="order-updates">Mises à jour des commandes</Label>
                      <Switch
                        id="order-updates"
                        checked={notifications.orderUpdates}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, orderUpdates: checked})
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="promotions">Offres et promotions</Label>
                      <Switch
                        id="promotions"
                        checked={notifications.promotions}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, promotions: checked})
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="newsletter">Newsletter</Label>
                      <Switch
                        id="newsletter"
                        checked={notifications.newsletter}
                        onCheckedChange={(checked) => 
                          setNotifications({...notifications, newsletter: checked})
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Préférences
                  </CardTitle>
                  <CardDescription>
                    Personnalisez votre expérience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Langue</Label>
                    <Select
                      value={preferences.language}
                      onValueChange={(value) => 
                        setPreferences({...preferences, language: value})
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="ar">العربية</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Devise</Label>
                    <Select
                      value={preferences.currency}
                      onValueChange={(value) => 
                        setPreferences({...preferences, currency: value})
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="XOF">XOF (CFA)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Thème</Label>
                    <Select
                      value={preferences.theme}
                      onValueChange={(value) => 
                        setPreferences({...preferences, theme: value})
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="system">
                          <div className="flex items-center gap-2">
                            <Smartphone className="h-4 w-4" />
                            Système
                          </div>
                        </SelectItem>
                        <SelectItem value="light">
                          <div className="flex items-center gap-2">
                            <Sun className="h-4 w-4" />
                            Clair
                          </div>
                        </SelectItem>
                        <SelectItem value="dark">
                          <div className="flex items-center gap-2">
                            <Moon className="h-4 w-4" />
                            Sombre
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy & Security */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Confidentialité et sécurité
                  </CardTitle>
                  <CardDescription>
                    Gérez vos données et la sécurité de votre compte
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger mes données
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" />
                    Historique de connexion
                  </Button>
                  
                  <Button variant="destructive" className="w-full justify-start">
                    Supprimer mon compte
                  </Button>
                </CardContent>
              </Card>

              {/* Save Button */}
              <div className="flex justify-end">
                <Button size="lg">
                  Sauvegarder les modifications
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
