import {
  BarChart3,
  ClipboardCheck,
  CreditCard,
  FileText,
  LayoutDashboard,
  Map as MapIcon,
  Pill,
  Receipt,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
  Boxes,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  /** Build step from the Phase 01 plan that delivers this screen. */
  buildStep: number;
}

export const NAV_ITEMS: NavItem[] = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard, buildStep: 2 },
  { path: "/orders", label: "Orders", icon: ShoppingBag, buildStep: 4 },
  { path: "/prescriptions", label: "Prescriptions", icon: FileText, buildStep: 5 },
  { path: "/customers", label: "Customers", icon: Users, buildStep: 5 },
  { path: "/catalogue", label: "Catalogue", icon: Pill, buildStep: 5 },
  { path: "/inventory", label: "Inventory", icon: Boxes, buildStep: 5 },
  { path: "/grn", label: "GRN", icon: ClipboardCheck, buildStep: 5 },
  { path: "/delivery", label: "Delivery Zones", icon: MapIcon, buildStep: 6 },
  { path: "/invoices", label: "Invoices", icon: Receipt, buildStep: 6 },
  { path: "/payments", label: "Payments", icon: CreditCard, buildStep: 6 },
  { path: "/shipments", label: "Shipments", icon: Truck, buildStep: 6 },
  { path: "/users", label: "Users & Roles", icon: ShieldCheck, buildStep: 7 },
  { path: "/reports", label: "Reports", icon: BarChart3, buildStep: 7 },
  { path: "/settings", label: "Settings", icon: Settings, buildStep: 7 },
];

