import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/sidebars/ClientSidebar";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const ClientCommandes = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Commandes" /></main></div></SidebarProvider>
);

export const ClientLivraisons = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Livraisons" /></main></div></SidebarProvider>
);

export const ClientBoutiques = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Boutiques" /></main></div></SidebarProvider>
);

export const ClientDebours = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Débours" /></main></div></SidebarProvider>
);

export const ClientEntrepots = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Entrepôts" /></main></div></SidebarProvider>
);

export const ClientZones = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Zones" /></main></div></SidebarProvider>
);

export const ClientCatalogues = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Catalogues" /></main></div></SidebarProvider>
);

export const ClientReclamations = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Réclamations" /></main></div></SidebarProvider>
);

export const ClientLoads = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Loads" /></main></div></SidebarProvider>
);

export const ClientPromotions = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Promotions" /></main></div></SidebarProvider>
);

export const ClientProfil = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Mon Profil" /></main></div></SidebarProvider>
);

export const ClientParametres = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><ClientSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Paramètres" /></main></div></SidebarProvider>
);
