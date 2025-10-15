import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Search, Upload, File, Calendar } from 'lucide-react';

export const ClientDocuments = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Données d'exemple
  const documents = [
    {
      id: '1',
      name: 'Contrat de transport - REF-2024-001',
      type: 'Contrat',
      date: '2024-01-15',
      size: '245 KB',
      format: 'PDF',
      reference: 'REF-2024-001'
    },
    {
      id: '2',
      name: 'Facture - REF-2024-001',
      type: 'Facture',
      date: '2024-01-20',
      size: '128 KB',
      format: 'PDF',
      reference: 'REF-2024-001'
    },
    {
      id: '3',
      name: 'Bon de livraison - REF-2024-001',
      type: 'Bon de livraison',
      date: '2024-01-20',
      size: '89 KB',
      format: 'PDF',
      reference: 'REF-2024-001'
    },
    {
      id: '4',
      name: 'Certificat d\'assurance - REF-2023-125',
      type: 'Assurance',
      date: '2023-12-10',
      size: '312 KB',
      format: 'PDF',
      reference: 'REF-2023-125'
    },
    {
      id: '5',
      name: 'Facture - REF-2023-125',
      type: 'Facture',
      date: '2023-12-18',
      size: '156 KB',
      format: 'PDF',
      reference: 'REF-2023-125'
    }
  ];

  const getDocumentIcon = (type: string) => {
    return <FileText className="h-5 w-5 text-primary" />;
  };

  const getTypeBadge = (type: string) => {
    const colors: { [key: string]: string } = {
      'Contrat': 'bg-blue-500',
      'Facture': 'bg-green-500',
      'Bon de livraison': 'bg-purple-500',
      'Assurance': 'bg-orange-500'
    };
    return <Badge className={colors[type] || 'bg-gray-500'}>{type}</Badge>;
  };

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const documentsByType = documents.reduce((acc, doc) => {
    acc[doc.type] = (acc[doc.type] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <main className="flex-1">
          <header className="h-16 border-b border-border flex items-center px-4">
            <SidebarTrigger className="mr-4" />
            <h2 className="text-xl font-semibold">Mes Documents</h2>
          </header>
          
          <div className="container mx-auto px-4 py-8">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center p-6">
                  <FileText className="h-8 w-8 text-primary mr-4" />
                  <div>
                    <p className="text-2xl font-bold">{documents.length}</p>
                    <p className="text-sm text-muted-foreground">Total</p>
                  </div>
                </CardContent>
              </Card>
              {Object.entries(documentsByType).slice(0, 3).map(([type, count]) => (
                <Card key={type}>
                  <CardContent className="flex items-center p-6">
                    <File className="h-8 w-8 text-muted-foreground mr-4" />
                    <div>
                      <p className="text-2xl font-bold">{count}</p>
                      <p className="text-sm text-muted-foreground">{type}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Search and Upload */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher un document..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button>
                    <Upload className="h-4 w-4 mr-2" />
                    Téléverser un document
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Documents List */}
            <Card>
              <CardHeader>
                <CardTitle>Tous les documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {getDocumentIcon(doc.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{doc.name}</h4>
                            {getTypeBadge(doc.type)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(doc.date).toLocaleDateString('fr-FR')}
                            </span>
                            <span>{doc.size}</span>
                            <span className="font-medium">{doc.format}</span>
                            <span>Ref: {doc.reference}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  ))}
                </div>

                {filteredDocuments.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Aucun document trouvé</p>
                    <p className="text-sm text-muted-foreground">
                      Essayez d'ajuster votre recherche
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
