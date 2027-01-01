export type OrderStatus =
  | "Pending"
  | "Prescription review"
  | "Processing"
  | "Ready"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type PaymentStatus = "Paid" | "Unpaid" | "Refunded";

export interface MockOrder {
  id: string;
  customer: string;
  email: string;
  initials: string;
  date: string;
  time: string;
  items: number;
  amount: number;
  status: OrderStatus;
  payment: PaymentStatus;
  prescription: boolean;
  channel: "Web" | "Mobile";
}

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: "ORD-1048",
    customer: "Nimal Perera",
    email: "nimal.perera@example.com",
    initials: "NP",
    date: "Jan 1, 2027",
    time: "7:32 PM",
    items: 4,
    amount: 12450,
    status: "Prescription review",
    payment: "Unpaid",
    prescription: true,
    channel: "Web",
  },
  {
    id: "ORD-1047",
    customer: "Samantha Fernando",
    email: "samantha.f@example.com",
    initials: "SF",
    date: "Jan 1, 2027",
    time: "6:48 PM",
    items: 2,
    amount: 7890,
    status: "Processing",
    payment: "Paid",
    prescription: false,
    channel: "Mobile",
  },
  {
    id: "ORD-1046",
    customer: "Amal Silva",
    email: "amal.silva@example.com",
    initials: "AS",
    date: "Jan 1, 2027",
    time: "5:21 PM",
    items: 6,
    amount: 18620,
    status: "Ready",
    payment: "Paid",
    prescription: true,
    channel: "Web",
  },
  {
    id: "ORD-1045",
    customer: "Kasuni Jayawardena",
    email: "kasuni.j@example.com",
    initials: "KJ",
    date: "Jan 1, 2027",
    time: "4:10 PM",
    items: 3,
    amount: 5450,
    status: "Shipped",
    payment: "Paid",
    prescription: false,
    channel: "Mobile",
  },
  {
    id: "ORD-1044",
    customer: "Ruwan Dissanayake",
    email: "ruwan.d@example.com",
    initials: "RD",
    date: "Jan 1, 2027",
    time: "3:55 PM",
    items: 5,
    amount: 21380,
    status: "Delivered",
    payment: "Paid",
    prescription: true,
    channel: "Web",
  },
  {
    id: "ORD-1043",
    customer: "Dilini Rathnayake",
    email: "dilini.r@example.com",
    initials: "DR",
    date: "Jan 1, 2027",
    time: "2:36 PM",
    items: 1,
    amount: 2750,
    status: "Pending",
    payment: "Unpaid",
    prescription: false,
    channel: "Mobile",
  },
  {
    id: "ORD-1042",
    customer: "Tharindu Madushanka",
    email: "tharindu.m@example.com",
    initials: "TM",
    date: "Jan 1, 2027",
    time: "1:12 PM",
    items: 3,
    amount: 9320,
    status: "Delivered",
    payment: "Refunded",
    prescription: false,
    channel: "Web",
  },
  {
    id: "ORD-1041",
    customer: "Malsha Gunasekara",
    email: "malsha.g@example.com",
    initials: "MG",
    date: "Jan 1, 2027",
    time: "11:48 AM",
    items: 2,
    amount: 4180,
    status: "Cancelled",
    payment: "Refunded",
    prescription: false,
    channel: "Mobile",
  },
];
