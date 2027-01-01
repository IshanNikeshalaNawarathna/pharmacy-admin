export type CustomerStatus = "Active" | "Inactive";

export interface MockCustomer {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  location: string;
  joined: string;
  orders: number;
  spent: number;
  status: CustomerStatus;
  prescriptionCount: number;
}

export const MOCK_CUSTOMERS: MockCustomer[] = [
  {
    id: "CUS-1058",
    name: "Nimal Perera",
    initials: "NP",
    email: "nimal.perera@example.com",
    phone: "+94 77 123 4567",
    location: "Colombo",
    joined: "Dec 18, 2026",
    orders: 8,
    spent: 68450,
    status: "Active",
    prescriptionCount: 3,
  },
  {
    id: "CUS-1057",
    name: "Samantha Fernando",
    initials: "SF",
    email: "samantha.f@example.com",
    phone: "+94 71 432 9821",
    location: "Gampaha",
    joined: "Dec 12, 2026",
    orders: 5,
    spent: 42180,
    status: "Active",
    prescriptionCount: 1,
  },
  {
    id: "CUS-1056",
    name: "Amal Silva",
    initials: "AS",
    email: "amal.silva@example.com",
    phone: "+94 76 555 1098",
    location: "Kandy",
    joined: "Nov 29, 2026",
    orders: 12,
    spent: 112340,
    status: "Active",
    prescriptionCount: 6,
  },
  {
    id: "CUS-1055",
    name: "Kasuni Jayawardena",
    initials: "KJ",
    email: "kasuni.j@example.com",
    phone: "+94 70 284 6610",
    location: "Galle",
    joined: "Nov 21, 2026",
    orders: 3,
    spent: 24750,
    status: "Active",
    prescriptionCount: 2,
  },
  {
    id: "CUS-1054",
    name: "Ruwan Dissanayake",
    initials: "RD",
    email: "ruwan.d@example.com",
    phone: "+94 77 803 4455",
    location: "Kurunegala",
    joined: "Oct 30, 2026",
    orders: 9,
    spent: 95820,
    status: "Active",
    prescriptionCount: 4,
  },
  {
    id: "CUS-1053",
    name: "Dilini Rathnayake",
    initials: "DR",
    email: "dilini.r@example.com",
    phone: "+94 75 672 1182",
    location: "Colombo",
    joined: "Sep 14, 2026",
    orders: 2,
    spent: 11800,
    status: "Inactive",
    prescriptionCount: 1,
  },
  {
    id: "CUS-1052",
    name: "Tharindu Madushanka",
    initials: "TM",
    email: "tharindu.m@example.com",
    phone: "+94 72 319 7088",
    location: "Gampaha",
    joined: "Aug 8, 2026",
    orders: 4,
    spent: 35640,
    status: "Inactive",
    prescriptionCount: 0,
  },
];
