import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Briefcase,
  DollarSign,
  ClipboardList,
  Sparkles,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Admin portal: products, services, pricing, orders, and site settings. */
export const adminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Home viral", href: "/admin/home", icon: Sparkles },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Services", href: "/admin/services", icon: Briefcase },
  { label: "Pricing", href: "/admin/pricing", icon: DollarSign },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Custom orders", href: "/admin/custom-orders", icon: ClipboardList },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];
