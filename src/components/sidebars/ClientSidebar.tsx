import { 
  LayoutDashboard, 
  ShoppingCart, 
  Truck, 
  Store, 
  CreditCard,
  Warehouse,
  MapPin,
  Package,
  AlertCircle,
  Boxes,
  Sparkles,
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

const clientMenuItems = [
  {
    title: "Dashboard",
    items: [
      { title: "Tableau de bord", url: "/client-dashboard", icon: LayoutDashboard },
    ]
  },
  {
    title: "E-commerce",
    items: [
      { title: "Commandes", url: "/client/commandes", icon: ShoppingCart },
      { title: "Livraisons", url: "/client/livraisons", icon: Truck },
      { title: "Boutiques", url: "/client/boutiques", icon: Store },
      { title: "Débours", url: "/client/debours", icon: CreditCard },
      { title: "Entrepôts", url: "/client/entrepots", icon: Warehouse },
      { title: "Zones", url: "/client/zones", icon: MapPin },
      { title: "Catalogues", url: "/client/catalogues", icon: Package },
      { title: "Réclamations", url: "/client/reclamations", icon: AlertCircle },
      { title: "Loads", url: "/client/loads", icon: Boxes },
      { title: "Promotions", url: "/client/promotions", icon: Sparkles },
    ]
  },
  {
    title: "Utilisateur",
    items: [
      { title: "Mon Profil", url: "/client/profil", icon: User },
      { title: "Paramètres", url: "/client/parametres", icon: Settings },
    ]
  }
];

export function ClientSidebar() {
  const { open: sidebarOpen } = useSidebar();

  return (
    <Sidebar className={sidebarOpen ? "w-64" : "w-16"} collapsible="icon">
      <SidebarContent>
        <div className="p-4 border-b border-sidebar-border">
          <h1 className={`font-bold text-xl text-primary transition-opacity ${!sidebarOpen && 'opacity-0'}`}>
            Teranga Logix
          </h1>
        </div>

        {clientMenuItems.map((section) => (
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
