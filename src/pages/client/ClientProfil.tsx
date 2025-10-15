import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, Building, MapPin, Calendar, Shield } from 'lucide-react';

export const ClientProfil = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  // Données d'exemple - À remplacer par des données réelles
  const [profileData, setProfileData] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    company: 'SARL Transport Plus',
    address: '123 Rue de la République',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    memberSince: '2023-01-15'
  });

  const handleSave = () => {
    // Logique de sauvegarde
    setIsEditing(false);
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Mon Profil</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <Card className="lg:col-span-1">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="text-2xl">
                        {profileData.firstName[0]}{profileData.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold">
                      {profileData.firstName} {profileData.lastName}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {profileData.company}
                    </p>
                    <Button variant="outline" className="w-full mb-2">
                      Changer la photo
                    </Button>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                      <Calendar className="h-4 w-4" />
                      Membre depuis {new Date(profileData.memberSince).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Details */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Informations personnelles</CardTitle>
                    {!isEditing ? (
                      <Button onClick={() => setIsEditing(true)}>
                        Modifier
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          Annuler
                        </Button>
                        <Button onClick={handleSave}>
                          Sauvegarder
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="personal" className="space-y-4">
                    <TabsList>
                      <TabsTrigger value="personal">Informations</TabsTrigger>
                      <TabsTrigger value="address">Adresse</TabsTrigger>
                      <TabsTrigger value="security">Sécurité</TabsTrigger>
                    </TabsList>

                    <TabsContent value="personal">
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">
                              <User className="h-4 w-4 inline mr-2" />
                              Prénom
                            </Label>
                            <Input
                              id="firstName"
                              value={profileData.firstName}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">
                              <User className="h-4 w-4 inline mr-2" />
                              Nom
                            </Label>
                            <Input
                              id="lastName"
                              value={profileData.lastName}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">
                            <Mail className="h-4 w-4 inline mr-2" />
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            disabled={!isEditing}
                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="phone">
                            <Phone className="h-4 w-4 inline mr-2" />
                            Téléphone
                          </Label>
                          <Input
                            id="phone"
                            value={profileData.phone}
                            disabled={!isEditing}
                            onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="company">
                            <Building className="h-4 w-4 inline mr-2" />
                            Entreprise
                          </Label>
                          <Input
                            id="company"
                            value={profileData.company}
                            disabled={!isEditing}
                            onChange={(e) => setProfileData({...profileData, company: e.target.value})}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="address">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="address">
                            <MapPin className="h-4 w-4 inline mr-2" />
                            Adresse
                          </Label>
                          <Input
                            id="address"
                            value={profileData.address}
                            disabled={!isEditing}
                            onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="city">Ville</Label>
                            <Input
                              id="city"
                              value={profileData.city}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, city: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="postalCode">Code postal</Label>
                            <Input
                              id="postalCode"
                              value={profileData.postalCode}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, postalCode: e.target.value})}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="country">Pays</Label>
                          <Input
                            id="country"
                            value={profileData.country}
                            disabled={!isEditing}
                            onChange={(e) => setProfileData({...profileData, country: e.target.value})}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="security">
                      <div className="space-y-4">
                        <div className="flex items-start gap-4 p-4 border rounded-lg">
                          <Shield className="h-8 w-8 text-primary" />
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">Mot de passe</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                              Dernière modification il y a 3 mois
                            </p>
                            <Button variant="outline">
                              Changer le mot de passe
                            </Button>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4 p-4 border rounded-lg">
                          <Shield className="h-8 w-8 text-primary" />
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">Authentification à deux facteurs</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                              Ajoutez une couche de sécurité supplémentaire à votre compte
                            </p>
                            <Button variant="outline">
                              Activer 2FA
                            </Button>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
