import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Track from "./pages/Track";
import Quote from "./pages/Quote";
import Auth from "./pages/Auth";
import Tools from "./pages/Tools";
import Products from "./pages/Products";
import About from "./pages/About";
import API from "./pages/API";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Departures from "./pages/Departures";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import DeveloperDashboard from "./pages/DeveloperDashboard";
import * as ClientPages from "./pages/client";
import * as AdminPages from "./pages/admin/AdminPlaceholder";
import * as DevPages from "./pages/developer/DeveloperPlaceholder";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Jobs from "./pages/Jobs";
import Partnership from "./pages/Partnership";
import Documentation from "./pages/Documentation";
import Examples from "./pages/Examples";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/track" element={<Track />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/api" element={<API />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/departures" element={<Departures />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/operations" element={<AdminPages.AdminOperations />} />
            <Route path="/admin/expeditions" element={<AdminPages.AdminExpeditions />} />
            <Route path="/admin/corridors" element={<AdminPages.AdminCorridors />} />
            <Route path="/admin/cotations" element={<AdminPages.AdminCotations />} />
            <Route path="/admin/utilisateurs" element={<AdminPages.AdminUtilisateurs />} />
            <Route path="/admin/clients" element={<AdminPages.AdminClients />} />
            <Route path="/admin/prestataires" element={<AdminPages.AdminPrestataires />} />
            <Route path="/admin/reclamations" element={<AdminPages.AdminReclamations />} />
            <Route path="/admin/promotions" element={<AdminPages.AdminPromotions />} />
            <Route path="/admin/localites" element={<AdminPages.AdminLocalites />} />
            <Route path="/admin/zones" element={<AdminPages.AdminZones />} />
            <Route path="/admin/tarifications" element={<AdminPages.AdminTarifications />} />
            <Route path="/admin/pays" element={<AdminPages.AdminPays />} />
            <Route path="/admin/parametres" element={<AdminPages.AdminParametres />} />
            <Route path="/admin/nationals" element={<AdminPages.AdminNationals />} />
            <Route path="/admin/internationals" element={<AdminPages.AdminInternationals />} />
            <Route path="/client-dashboard" element={<ClientDashboard />} />
            <Route path="/client/commandes" element={<ClientPages.ClientCommandes />} />
            <Route path="/client/suivre-colis" element={<ClientPages.ClientSuivreColis />} />
            <Route path="/client/historique" element={<ClientPages.ClientHistorique />} />
            <Route path="/client/documents" element={<ClientPages.ClientDocuments />} />
            <Route path="/client/factures" element={<ClientPages.ClientFactures />} />
            <Route path="/client/livraisons" element={<ClientPages.ClientLivraisons />} />
            <Route path="/client/boutiques" element={<ClientPages.ClientBoutiques />} />
            <Route path="/client/debours" element={<ClientPages.ClientDebours />} />
            <Route path="/client/entrepots" element={<ClientPages.ClientEntrepots />} />
            <Route path="/client/zones" element={<ClientPages.ClientZones />} />
            <Route path="/client/catalogues" element={<ClientPages.ClientCatalogues />} />
            <Route path="/client/reclamations" element={<ClientPages.ClientReclamations />} />
            <Route path="/client/loads" element={<ClientPages.ClientLoads />} />
            <Route path="/client/promotions" element={<ClientPages.ClientPromotions />} />
            <Route path="/client/profil" element={<ClientPages.ClientProfil />} />
            <Route path="/client/parametres" element={<ClientPages.ClientParametres />} />
            <Route path="/developer" element={<DeveloperDashboard />} />
            <Route path="/developer/api" element={<DevPages.DeveloperAPI />} />
            <Route path="/developer/documentation" element={<DevPages.DeveloperDocumentation />} />
            <Route path="/developer/api-keys" element={<DevPages.DeveloperAPIKeys />} />
            <Route path="/developer/exemples" element={<DevPages.DeveloperExemples />} />
            <Route path="/developer/profil" element={<DevPages.DeveloperProfil />} />
            <Route path="/developer/parametres" element={<DevPages.DeveloperParametres />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/partnership" element={<Partnership />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/examples" element={<Examples />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
