import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Navigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Package, Users, Settings, MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Quote {
  id: string;
  departure: string;
  destination: string;
  transport_mode: string;
  package_type: string;
  weight: string;
  dimensions: string;
  description: string;
  urgency: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  status: string;
  created_at: string;
}

const AdminDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('');

  useEffect(() => {
    if (user) {
      checkUserRole();
      fetchQuotes();
    }
  }, [user]);

  const checkUserRole = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user?.id)
        .maybeSingle();

      if (error) throw error;
      setUserRole(data?.role || '');
    } catch (error) {
      console.error('Error checking user role:', error);
    }
  };

  const fetchQuotes = async () => {
    try {
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setQuotes(data || []);
    } catch (error) {
      console.error('Error fetching quotes:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les demandes de devis",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateQuoteStatus = async (quoteId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('quotes')
        .update({ status: newStatus })
        .eq('id', quoteId);

      if (error) throw error;

      setQuotes(quotes.map(quote => 
        quote.id === quoteId ? { ...quote, status: newStatus } : quote
      ));

      toast({
        title: "Succès",
        description: "Statut de la demande mis à jour",
      });
    } catch (error) {
      console.error('Error updating quote status:', error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (userRole !== 'admin') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Accès refusé</h2>
            <p className="text-muted-foreground">Vous n'avez pas les permissions d'administrateur.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-warning';
      case 'approved': return 'bg-success';
      case 'rejected': return 'bg-destructive';
      case 'completed': return 'bg-primary';
      default: return 'bg-muted';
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

  const stats = {
    total: quotes.length,
    pending: quotes.filter(q => q.status === 'pending').length,
    approved: quotes.filter(q => q.status === 'approved').length,
    completed: quotes.filter(q => q.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Dashboard Administrateur
            </h1>
            <p className="text-muted-foreground text-lg">
              Gérez les demandes de devis et les opérations TERANGA LOGIX
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Package className="h-8 w-8 text-primary" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                    <p className="text-sm text-muted-foreground">Total demandes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Clock className="h-8 w-8 text-warning" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
                    <p className="text-sm text-muted-foreground">En attente</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-8 w-8 text-success" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.approved}</p>
                    <p className="text-sm text-muted-foreground">Approuvées</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-primary" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
                    <p className="text-sm text-muted-foreground">Terminées</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="quotes" className="space-y-6">
            <TabsList>
              <TabsTrigger value="quotes">Demandes de devis</TabsTrigger>
              <TabsTrigger value="users">Utilisateurs</TabsTrigger>
              <TabsTrigger value="settings">Paramètres</TabsTrigger>
            </TabsList>
            
            <TabsContent value="quotes" className="space-y-6">
              {loading ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Chargement des demandes...</p>
                  </CardContent>
                </Card>
              ) : quotes.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Aucune demande de devis
                    </h3>
                    <p className="text-muted-foreground">
                      Les nouvelles demandes apparaîtront ici
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {quotes.map((quote) => (
                    <Card key={quote.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">
                            {quote.departure} → {quote.destination}
                          </CardTitle>
                          <Badge className={getStatusColor(quote.status)}>
                            {getStatusText(quote.status)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <div>
                              <span className="font-medium">Contact:</span> {quote.contact_name}
                            </div>
                            <div>
                              <span className="font-medium">Email:</span> {quote.contact_email}
                            </div>
                            <div>
                              <span className="font-medium">Téléphone:</span> {quote.contact_phone || 'Non renseigné'}
                            </div>
                            <div>
                              <span className="font-medium">Transport:</span> {quote.transport_mode}
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <span className="font-medium">Poids:</span> {quote.weight} kg
                            </div>
                            <div>
                              <span className="font-medium">Dimensions:</span> {quote.dimensions || 'Non renseignées'}
                            </div>
                            <div>
                              <span className="font-medium">Urgence:</span> {quote.urgency || 'Standard'}
                            </div>
                            <div>
                              <span className="font-medium">Date:</span> {new Date(quote.created_at).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        {quote.description && (
                          <div className="mt-4">
                            <span className="font-medium">Description:</span>
                            <p className="text-muted-foreground mt-1">{quote.description}</p>
                          </div>
                        )}
                        
                        <div className="flex space-x-2 mt-6">
                          {quote.status === 'pending' && (
                            <>
                              <Button 
                                onClick={() => updateQuoteStatus(quote.id, 'approved')}
                                className="bg-success hover:bg-success/90"
                              >
                                Approuver
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => updateQuoteStatus(quote.id, 'rejected')}
                              >
                                Rejeter
                              </Button>
                            </>
                          )}
                          {quote.status === 'approved' && (
                            <Button 
                              onClick={() => updateQuoteStatus(quote.id, 'completed')}
                              className="btn-gradient"
                            >
                              Marquer comme terminé
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="users">
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Gestion des utilisateurs
                  </h3>
                  <p className="text-muted-foreground">
                    Cette fonctionnalité sera bientôt disponible
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings">
              <Card>
                <CardContent className="p-8 text-center">
                  <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Paramètres système
                  </h3>
                  <p className="text-muted-foreground">
                    Configuration avancée du système
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;