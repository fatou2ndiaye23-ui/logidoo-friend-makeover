import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download, Euro, Calendar, Filter, CreditCard } from 'lucide-react';

export const ClientFactures = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  // Données d'exemple
  const invoices = [
    {
      id: '1',
      number: 'FACT-2024-001',
      reference: 'REF-2024-001',
      date: '2024-01-20',
      dueDate: '2024-02-20',
      amount: '450.00',
      status: 'paid',
      paymentDate: '2024-01-25'
    },
    {
      id: '2',
      number: 'FACT-2024-002',
      reference: 'REF-2024-002',
      date: '2024-01-22',
      dueDate: '2024-02-22',
      amount: '380.00',
      status: 'pending',
      paymentDate: null
    },
    {
      id: '3',
      number: 'FACT-2023-125',
      reference: 'REF-2023-125',
      date: '2023-12-18',
      dueDate: '2024-01-18',
      amount: '320.00',
      status: 'paid',
      paymentDate: '2023-12-22'
    },
    {
      id: '4',
      number: 'FACT-2023-098',
      reference: 'REF-2023-098',
      date: '2023-11-12',
      dueDate: '2023-12-12',
      amount: '680.00',
      status: 'paid',
      paymentDate: '2023-11-15'
    },
    {
      id: '5',
      number: 'FACT-2024-003',
      reference: 'REF-2024-003',
      date: '2024-01-25',
      dueDate: '2024-02-25',
      amount: '520.00',
      status: 'overdue',
      paymentDate: null
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: { [key: string]: { label: string; color: string } } = {
      paid: { label: 'Payée', color: 'bg-green-500' },
      pending: { label: 'En attente', color: 'bg-yellow-500' },
      overdue: { label: 'En retard', color: 'bg-red-500' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const filteredInvoices = invoices.filter(invoice => 
    filterStatus === 'all' || invoice.status === filterStatus
  );

  const totalAmount = invoices.reduce((sum, inv) => sum + parseFloat(inv.amount), 0);
  const paidAmount = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + parseFloat(inv.amount), 0);
  const pendingAmount = invoices
    .filter(inv => inv.status === 'pending' || inv.status === 'overdue')
    .reduce((sum, inv) => sum + parseFloat(inv.amount), 0);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Mes Factures</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <FileText className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{invoices.length}</p>
                    <p className="text-sm text-muted-foreground">Total factures</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Euro className="h-8 w-8 text-blue-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{totalAmount.toFixed(2)} €</p>
                    <p className="text-sm text-muted-foreground">Montant total</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <CreditCard className="h-8 w-8 text-green-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{paidAmount.toFixed(2)} €</p>
                    <p className="text-sm text-muted-foreground">Payé</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center p-6">
                  <Euro className="h-8 w-8 text-yellow-500 mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{pendingAmount.toFixed(2)} €</p>
                    <p className="text-sm text-muted-foreground">En attente</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filter */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">Liste des factures</h3>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[200px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filtrer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les factures</SelectItem>
                      <SelectItem value="paid">Payées</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="overdue">En retard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Invoices List */}
            <div className="space-y-4">
              {filteredInvoices.map((invoice) => (
                <Card key={invoice.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-lg">{invoice.number}</h3>
                            <p className="text-sm text-muted-foreground">Ref: {invoice.reference}</p>
                          </div>
                          {getStatusBadge(invoice.status)}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="flex items-start gap-2">
                            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Date d'émission</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(invoice.date).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                            <div>
                              <p className="text-sm font-medium">Date d'échéance</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                          </div>
                          
                          {invoice.paymentDate && (
                            <div className="flex items-start gap-2">
                              <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <p className="text-sm font-medium">Date de paiement</p>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(invoice.paymentDate).toLocaleDateString('fr-FR')}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-between items-end gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Montant</p>
                          <p className="text-2xl font-bold text-primary">{invoice.amount} €</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Télécharger
                          </Button>
                          {invoice.status !== 'paid' && (
                            <Button size="sm">
                              <CreditCard className="h-4 w-4 mr-2" />
                              Payer
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredInvoices.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Aucune facture trouvée</p>
                  <p className="text-sm text-muted-foreground">
                    Ajustez le filtre pour voir plus de factures
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
