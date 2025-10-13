import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Package, MapPin, Clock, FileText } from 'lucide-react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";

const ClientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userQuotes, setUserQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchUserQuotes();
  }, [user, navigate]);

  const fetchUserQuotes = async () => {
    try {
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .eq('contact_email', user?.email)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUserQuotes(data || []);
    } catch (error) {
      console.error('Erreur lors de la récupération des devis:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'approved': return 'bg-green-500';
      case 'rejected': return 'bg-red-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'approved': return 'Approuvé';
      case 'rejected': return 'Rejeté';
      case 'completed': return 'Terminé';
      default: return status;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Tableau de bord Client</h2>
          </header>
          <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Tableau de bord client
            </h1>
            <p className="text-muted-foreground">
              Bienvenue, {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="flex items-center p-6">
                <FileText className="h-8 w-8 text-primary mr-4" />
                <div>
                  <p className="text-2xl font-bold">{userQuotes.length}</p>
                  <p className="text-muted-foreground">Devis totaux</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center p-6">
                <Clock className="h-8 w-8 text-yellow-500 mr-4" />
                <div>
                  <p className="text-2xl font-bold">
                    {userQuotes.filter(q => q.status === 'pending').length}
                  </p>
                  <p className="text-muted-foreground">En attente</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <Package className="h-8 w-8 text-green-500 mr-4" />
                <div>
                  <p className="text-2xl font-bold">
                    {userQuotes.filter(q => q.status === 'approved').length}
                  </p>
                  <p className="text-muted-foreground">Approuvés</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="quotes" className="space-y-4">
            <TabsList>
              <TabsTrigger value="quotes">Mes devis</TabsTrigger>
              <TabsTrigger value="profile">Mon profil</TabsTrigger>
            </TabsList>

            <TabsContent value="quotes">
              <Card>
                <CardHeader>
                  <CardTitle>Mes demandes de devis</CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <p>Chargement...</p>
                  ) : userQuotes.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        Vous n'avez pas encore de demandes de devis.
                      </p>
                      <Button onClick={() => navigate('/quote')}>
                        Faire une demande
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userQuotes.map((quote: any) => (
                        <Card key={quote.id} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-semibold text-lg">
                                  {quote.departure} → {quote.destination}
                                </h3>
                                <p className="text-muted-foreground">
                                  {quote.transport_mode} • {quote.package_type}
                                </p>
                              </div>
                              <Badge className={getStatusColor(quote.status)}>
                                {getStatusText(quote.status)}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p><span className="font-medium">Poids:</span> {quote.weight}</p>
                                <p><span className="font-medium">Dimensions:</span> {quote.dimensions}</p>
                              </div>
                              <div>
                                <p><span className="font-medium">Urgence:</span> {quote.urgency}</p>
                                <p><span className="font-medium">Date:</span> {new Date(quote.created_at).toLocaleDateString('fr-FR')}</p>
                              </div>
                            </div>
                            
                            {quote.description && (
                              <div className="mt-4">
                                <p className="text-sm"><span className="font-medium">Description:</span> {quote.description}</p>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Informations du profil</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <p className="text-foreground">{user?.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Nom complet</label>
                      <p className="text-foreground">
                        {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Entreprise</label>
                      <p className="text-foreground">{user?.user_metadata?.company || 'Non renseignée'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Téléphone</label>
                      <p className="text-foreground">{user?.user_metadata?.phone || 'Non renseigné'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ClientDashboard;