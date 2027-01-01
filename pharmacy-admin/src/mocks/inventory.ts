export type StockStatus = "In stock" | "Low stock" | "Out of stock";

export interface MockStockItem {
  id: string;
  medicine: string;
  initials: string;
  sku: string;
  batch: string;
  location: string;
  available: number;
  reorderLevel: number;
  expiry: string;
  status: StockStatus;
  value: number;
}

export const MOCK_STOCK_ITEMS: MockStockItem[] = [
  {
    id: "STK-3011",
    medicine: "Atorvastatin 20mg",
    initials: "AT",
    sku: "ATV-20-TAB",
    batch: "ATV2604",
    location: "A-01-04",
    available: 320,
    reorderLevel: 80,
    expiry: "Apr 2028",
    status: "In stock",
    value: 59200,
  },
  {
    id: "STK-3010",
    medicine: "Metformin 500mg",
    initials: "ME",
    sku: "MET-500-TAB",
    batch: "MET2610",
    location: "B-02-06",
    available: 48,
    reorderLevel: 60,
    expiry: "Oct 2027",
    status: "Low stock",
    value: 4560,
  },
  {
    id: "STK-3009",
    medicine: "Amlodipine 5mg",
    initials: "AM",
    sku: "AML-5-TAB",
    batch: "AML2607",
    location: "A-03-02",
    available: 275,
    reorderLevel: 75,
    expiry: "Jul 2028",
    status: "In stock",
    value: 33000,
  },
  {
    id: "STK-3008",
    medicine: "Salbutamol Inhaler",
    initials: "SA",
    sku: "SAL-100-INH",
    batch: "SAL2611",
    location: "C-01-01",
    available: 0,
    reorderLevel: 20,
    expiry: "Nov 2027",
    status: "Out of stock",
    value: 0,
  },
  {
    id: "STK-3007",
    medicine: "Paracetamol 500mg",
    initials: "PA",
    sku: "PAR-500-TAB",
    batch: "PAR2608",
    location: "D-04-08",
    available: 620,
    reorderLevel: 150,
    expiry: "Aug 2028",
    status: "In stock",
    value: 21700,
  },
  {
    id: "STK-3006",
    medicine: "Omeprazole 20mg",
    initials: "OM",
    sku: "OME-20-CAP",
    batch: "OME2612",
    location: "B-01-05",
    available: 36,
    reorderLevel: 50,
    expiry: "Dec 2027",
    status: "Low stock",
    value: 7560,
  },
];
