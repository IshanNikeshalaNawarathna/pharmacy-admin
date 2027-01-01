export type PaymentStatus = "Completed" | "Pending" | "Failed" | "Refunded";

export interface MockPayment {
  id: string;
  invoiceId: string;
  customer: string;
  initials: string;
  date: string;
  time: string;
  method: "Card" | "Bank transfer" | "Cash" | "Mobile wallet";
  reference: string;
  amount: number;
  status: PaymentStatus;
}

export const MOCK_PAYMENTS: MockPayment[] = [
  {
    id: "PAY-5091",
    invoiceId: "INV-2070",
    customer: "Samantha Fernando",
    initials: "SF",
    date: "Jan 1, 2027",
    time: "6:51 PM",
    method: "Card",
    reference: "CH-88420-1",
    amount: 7890,
    status: "Completed",
  },
  {
    id: "PAY-5090",
    invoiceId: "INV-2069",
    customer: "Amal Silva",
    initials: "AS",
    date: "Jan 1, 2027",
    time: "5:24 PM",
    method: "Bank transfer",
    reference: "BT-77219",
    amount: 18620,
    status: "Completed",
  },
  {
    id: "PAY-5089",
    invoiceId: "INV-2071",
    customer: "Nimal Perera",
    initials: "NP",
    date: "Jan 1, 2027",
    time: "7:36 PM",
    method: "Mobile wallet",
    reference: "MW-55103",
    amount: 12450,
    status: "Pending",
  },
  {
    id: "PAY-5088",
    invoiceId: "INV-2067",
    customer: "Ruwan Dissanayake",
    initials: "RD",
    date: "Dec 31, 2026",
    time: "4:12 PM",
    method: "Bank transfer",
    reference: "BT-77182",
    amount: 21380,
    status: "Completed",
  },
  {
    id: "PAY-5087",
    invoiceId: "INV-2065",
    customer: "Tharindu Madushanka",
    initials: "TM",
    date: "Dec 30, 2026",
    time: "1:05 PM",
    method: "Card",
    reference: "CH-88201-2",
    amount: 9320,
    status: "Refunded",
  },
  {
    id: "PAY-5086",
    invoiceId: "INV-2068",
    customer: "Kasuni Jayawardena",
    initials: "KJ",
    date: "Dec 30, 2026",
    time: "11:48 AM",
    method: "Cash",
    reference: "POS-1844",
    amount: 5450,
    status: "Failed",
  },
];
