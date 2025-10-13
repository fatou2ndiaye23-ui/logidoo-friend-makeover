import { 
  LayoutDashboard, 
  Settings,
  Users,
  UserCheck,
  Building2,
  AlertCircle,
  Sparkles,
  MapPin,
  Map,
  DollarSign,
  Globe,
  Plane,
  Ship,
  Truck,
  FileText,
  Route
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

const adminMenuItems = [
  {
    title: "Dashboard",
    items: [
      { title: "Tableau de bord", url: "/admin", icon: LayoutDashboard },
    ]
  },
  {
    title: "Services",
    items: [
      { title: "Opérations", url: "/admin/operations", icon: Settings },
      { title: "Expéditions", url: "/admin/expeditions", icon: Truck },
      { title: "Corridors", url: "/admin/corridors", icon: Route },
      { title: "Cotations", url: "/admin/cotations", icon: FileText },
    ]
  },
  {
    title: "Gestion",
    items: [
      { title: "Utilisateurs", url: "/admin/utilisateurs", icon: Users },
      { title: "Clients", url: "/admin/clients", icon: UserCheck },
      { title: "Prestataires", url: "/admin/prestataires", icon: Building2 },
      { title: "Réclamations", url: "/admin/reclamations", icon: AlertCircle },
      { title: "Promotions", url: "/admin/promotions", icon: Sparkles },
    ]
  },
  {
    title: "Paramètres",
    items: [
      { title: "Localités", url: "/admin/localites", icon: MapPin },
      { title: "Zones", url: "/admin/zones", icon: Map },
      { title: "Tarifications", url: "/admin/tarifications", icon: DollarSign },
      { title: "Pays", url: "/admin/pays", icon: Globe },
      { title: "Paramètres", url: "/admin/parametres", icon: Settings },
    ]
  },
  {
    title: "OLD SERVICE",
    items: [
      { title: "Nationals", url: "/admin/nationals", icon: Plane },
      { title: "Internationals", url: "/admin/internationals", icon: Ship },
    ]
  }
];

export function AdminSidebar() {
  const { open: sidebarOpen } = useSidebar();

  return (
    <Sidebar className={sidebarOpen ? "w-64" : "w-16"} collapsible="icon">
      <SidebarContent>
        <div className="p-4 border-b border-sidebar-border">
          <h1 className={`font-bold text-xl text-primary transition-opacity ${!sidebarOpen && 'opacity-0'}`}>
            Teranga Logix
          </h1>
        </div>

        {adminMenuItems.map((section) => (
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
