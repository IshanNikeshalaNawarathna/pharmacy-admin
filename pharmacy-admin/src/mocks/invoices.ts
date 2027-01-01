export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue" | "Cancelled";

export interface MockInvoice {
  id: string;
  orderId: string;
  customer: string;
  initials: string;
  issued: string;
  due: string;
  amount: number;
  status: InvoiceStatus;
  method: string;
}

export const MOCK_INVOICES: MockInvoice[] = [
  {
    id: "INV-2071",
    orderId: "ORD-1048",
    customer: "Nimal Perera",
    initials: "NP",
    issued: "Jan 1, 2027",
    due: "Jan 8, 2027",
    amount: 12450,
    status: "Sent",
    method: "Bank transfer",
  },
  {
    id: "INV-2070",
    orderId: "ORD-1047",
    customer: "Samantha Fernando",
    initials: "SF",
    issued: "Jan 1, 2027",
    due: "Jan 8, 2027",
    amount: 7890,
    status: "Paid",
    method: "Card",
  },
  {
    id: "INV-2069",
    orderId: "ORD-1046",
    customer: "Amal Silva",
    initials: "AS",
    issued: "Jan 1, 2027",
    due: "Jan 8, 2027",
    amount: 18620,
    status: "Paid",
    method: "Card",
  },
  {
    id: "INV-2068",
    orderId: "ORD-1045",
    customer: "Kasuni Jayawardena",
    initials: "KJ",
    issued: "Dec 31, 2026",
    due: "Jan 7, 2027",
    amount: 5450,
    status: "Overdue",
    method: "Cash",
  },
  {
    id: "INV-2067",
    orderId: "ORD-1044",
    customer: "Ruwan Dissanayake",
    initials: "RD",
    issued: "Dec 31, 2026",
    due: "Jan 7, 2027",
    amount: 21380,
    status: "Paid",
    method: "Bank transfer",
  },
  {
    id: "INV-2066",
    orderId: "ORD-1043",
    customer: "Dilini Rathnayake",
    initials: "DR",
    issued: "Dec 30, 2026",
    due: "Jan 6, 2027",
    amount: 2750,
    status: "Draft",
    method: "Not selected",
  },
  {
    id: "INV-2065",
    orderId: "ORD-1042",
    customer: "Tharindu Madushanka",
    initials: "TM",
    issued: "Dec 30, 2026",
    due: "Jan 6, 2027",
    amount: 9320,
    status: "Cancelled",
    method: "Card",
  },
];
