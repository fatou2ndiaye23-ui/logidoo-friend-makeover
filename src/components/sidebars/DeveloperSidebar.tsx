import { 
  LayoutDashboard, 
  Code,
  BookOpen,
  Key,
  FileCode,
  User,
  Settings
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const developerMenuItems = [
  {
    title: "Dashboard",
    items: [
      { title: "Tableau de bord", url: "/developer-dashboard", icon: LayoutDashboard },
    ]
  },
  {
    title: "Développement",
    items: [
      { title: "API", url: "/developer/api", icon: Code },
      { title: "Documentation", url: "/developer/documentation", icon: BookOpen },
      { title: "Clés API", url: "/developer/api-keys", icon: Key },
      { title: "Exemples", url: "/developer/exemples", icon: FileCode },
    ]
  },
  {
    title: "Utilisateur",
    items: [
      { title: "Mon Profil", url: "/developer/profil", icon: User },
      { title: "Paramètres", url: "/developer/parametres", icon: Settings },
    ]
  }
];

export function DeveloperSidebar() {
  const { open: sidebarOpen } = useSidebar();

  return (
    <Sidebar className={sidebarOpen ? "w-64" : "w-16"} collapsible="icon">
      <SidebarContent>
        <div className="p-4 border-b border-sidebar-border">
          <h1 className={`font-bold text-xl text-primary transition-opacity ${!sidebarOpen && 'opacity-0'}`}>
            Teranga Logix
          </h1>
        </div>

        {developerMenuItems.map((section) => (
          <SidebarGroup key={section.title}>
            {sidebarOpen && <SidebarGroupLabel>{section.title}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url}
                        className={({ isActive }) => 
                          isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
                        }
                      >
                        <item.icon className="h-4 w-4" />
                        {sidebarOpen && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
