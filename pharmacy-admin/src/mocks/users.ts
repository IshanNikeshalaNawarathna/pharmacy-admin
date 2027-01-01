export type UserStatus = "Active" | "Invited" | "Suspended";

export interface MockUser {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: "Administrator" | "Pharmacist" | "Inventory manager" | "Accounts" | "Support";
  department: string;
  status: UserStatus;
  lastActive: string;
  permissions: number;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: "USR-101",
    name: "Asha Dias",
    initials: "AD",
    email: "asha.dias@pharmaflow.com",
    role: "Pharmacist",
    department: "Clinical operations",
    status: "Active",
    lastActive: "Now",
    permissions: 18,
  },
  {
    id: "USR-102",
    name: "Malik Fernando",
    initials: "MF",
    email: "malik.f@pharmaflow.com",
    role: "Administrator",
    department: "Management",
    status: "Active",
    lastActive: "12 min ago",
    permissions: 32,
  },
  {
    id: "USR-103",
    name: "Dinithi Silva",
    initials: "DS",
    email: "dinithi.s@pharmaflow.com",
    role: "Inventory manager",
    department: "Warehouse",
    status: "Active",
    lastActive: "1 hour ago",
    permissions: 14,
  },
  {
    id: "USR-104",
    name: "Kavinda Perera",
    initials: "KP",
    email: "kavinda.p@pharmaflow.com",
    role: "Accounts",
    department: "Finance",
    status: "Active",
    lastActive: "Yesterday",
    permissions: 12,
  },
  {
    id: "USR-105",
    name: "Nadeesha Jay",
    initials: "NJ",
    email: "nadeesha.j@pharmaflow.com",
    role: "Support",
    department: "Customer care",
    status: "Invited",
    lastActive: "Invitation sent",
    permissions: 8,
  },
  {
    id: "USR-106",
    name: "Sandun Weerasinghe",
    initials: "SW",
    email: "sandun.w@pharmaflow.com",
    role: "Pharmacist",
    department: "Clinical operations",
    status: "Suspended",
    lastActive: "Dec 18, 2026",
    permissions: 18,
  },
];
