import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export { DeveloperAPI } from "./DeveloperAPI";
export { DeveloperDocumentation } from "./DeveloperDocumentation";
export { DeveloperAPIKeys } from "./DeveloperAPIKeys";
export { DeveloperExemples } from "./DeveloperExemples";

export const DeveloperProfil = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Mon Profil" /></main></div></SidebarProvider>
);

export const DeveloperParametres = () => (
  <SidebarProvider><div className="flex min-h-screen w-full"><DeveloperSidebar /><main className="flex-1"><header className="h-16 border-b flex items-center px-4"><SidebarTrigger /></header><PlaceholderPage title="Paramètres" /></main></div></SidebarProvider>
);
