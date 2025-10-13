import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const DeveloperAPI = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="API" /></main></div></SidebarProvider>
);

export const DeveloperDocumentation = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Documentation" /></main></div></SidebarProvider>
);

export const DeveloperAPIKeys = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Clés API" /></main></div></SidebarProvider>
);

export const DeveloperExemples = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Exemples" /></main></div></SidebarProvider>
);

export const DeveloperProfil = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Mon Profil" /></main></div></SidebarProvider>
);

export const DeveloperParametres = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Paramètres" /></main></div></SidebarProvider>
);
