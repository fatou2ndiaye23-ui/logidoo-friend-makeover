import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/sidebars/AdminSidebar";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const AdminOperations = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Opérations" /></main></div></SidebarProvider>
);

export const AdminExpeditions = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Expéditions" /></main></div></SidebarProvider>
);

export const AdminCorridors = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Corridors" /></main></div></SidebarProvider>
);

export const AdminCotations = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Cotations" /></main></div></SidebarProvider>
);

export const AdminUtilisateurs = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Utilisateurs" /></main></div></SidebarProvider>
);

export const AdminClients = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Clients" /></main></div></SidebarProvider>
);

export const AdminPrestataires = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Prestataires" /></main></div></SidebarProvider>
);

export const AdminReclamations = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Réclamations" /></main></div></SidebarProvider>
);

export const AdminPromotions = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Promotions" /></main></div></SidebarProvider>
);

export const AdminLocalites = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Localités" /></main></div></SidebarProvider>
);

export const AdminZones = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Zones" /></main></div></SidebarProvider>
);

export const AdminTarifications = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Tarifications" /></main></div></SidebarProvider>
);

export const AdminPays = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Pays" /></main></div></SidebarProvider>
);

export const AdminParametres = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Paramètres" /></main></div></SidebarProvider>
);

export const AdminNationals = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Services Nationaux" /></main></div></SidebarProvider>
);

export const AdminInternationals = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><AdminSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Services Internationaux" /></main></div></SidebarProvider>
);
