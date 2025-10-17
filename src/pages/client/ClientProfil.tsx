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
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export const ClientProfil = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    company: '',
  });

  // Update form when profile loads
  useState(() => {
    if (profile) {
      setProfileData({
        first_name: profile.first_name || '',
        last_name: profile.last_name || '',
        phone: profile.phone || '',
        company: profile.company || '',
      });
    }
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: typeof profileData) => {
      if (!user) throw new Error('User not authenticated');
      const { error } = await supabase
        .from('profiles')
        .update(data)
        .eq('user_id', user.id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setIsEditing(false);
      toast({
        title: "Profil mis à jour",
        description: "Vos informations ont été enregistrées avec succès",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le profil",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateProfileMutation.mutate(profileData);
  };

  if (isLoading || !profile) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <ClientSidebar />
          <main className="flex-1 p-6">
            <div className="flex items-center justify-center h-full">
              <p>Chargement...</p>
            </div>
          </main>
        </div>
      </SidebarProvider>
    );
  }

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
                        {profile.first_name?.[0]}{profile.last_name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold">
                      {profile.first_name} {profile.last_name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {profile.company}
                    </p>
                    <Button variant="outline" className="w-full mb-2">
                      Changer la photo
                    </Button>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                      <Calendar className="h-4 w-4" />
                      Membre depuis {new Date(profile.created_at).toLocaleDateString('fr-FR')}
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
                        <Button onClick={handleSave} disabled={updateProfileMutation.isPending}>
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
                              value={profileData.first_name}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, first_name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">
                              <User className="h-4 w-4 inline mr-2" />
                              Nom
                            </Label>
                            <Input
                              id="lastName"
                              value={profileData.last_name}
                              disabled={!isEditing}
                              onChange={(e) => setProfileData({...profileData, last_name: e.target.value})}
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
                            value={user?.email || ''}
                            disabled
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

                    <TabsContent value="security">
                      <div className="space-y-4">
                        <div className="flex items-start gap-4 p-4 border rounded-lg">
                          <Shield className="h-8 w-8 text-primary" />
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">Mot de passe</h4>
                            <p className="text-sm text-muted-foreground mb-4">
                              Gérez votre mot de passe
                            </p>
                            <Button variant="outline">
                              Changer le mot de passe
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
