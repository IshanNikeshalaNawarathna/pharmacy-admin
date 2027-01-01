export type ProductStatus = "Active" | "Low stock" | "Out of stock" | "Inactive";

export interface MockProduct {
  id: string;
  name: string;
  genericName: string;
  initials: string;
  category: string;
  form: string;
  strength: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
  prescriptionRequired: boolean;
}

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: "MED-1001",
    name: "Atorvastatin",
    genericName: "Atorvastatin calcium",
    initials: "AT",
    category: "Cardiovascular",
    form: "Tablet",
    strength: "20mg",
    sku: "ATV-20-TAB",
    price: 185,
    stock: 320,
    status: "Active",
    prescriptionRequired: true,
  },
  {
    id: "MED-1002",
    name: "Metformin",
    genericName: "Metformin hydrochloride",
    initials: "ME",
    category: "Diabetes",
    form: "Tablet",
    strength: "500mg",
    sku: "MET-500-TAB",
    price: 95,
    stock: 48,
    status: "Low stock",
    prescriptionRequired: true,
  },
  {
    id: "MED-1003",
    name: "Amlodipine",
    genericName: "Amlodipine besilate",
    initials: "AM",
    category: "Cardiovascular",
    form: "Tablet",
    strength: "5mg",
    sku: "AML-5-TAB",
    price: 120,
    stock: 275,
    status: "Active",
    prescriptionRequired: true,
  },
  {
    id: "MED-1004",
    name: "Salbutamol",
    genericName: "Salbutamol sulfate",
    initials: "SA",
    category: "Respiratory",
    form: "Inhaler",
    strength: "100mcg",
    sku: "SAL-100-INH",
    price: 1450,
    stock: 0,
    status: "Out of stock",
    prescriptionRequired: true,
  },
  {
    id: "MED-1005",
    name: "Paracetamol",
    genericName: "Paracetamol",
    initials: "PA",
    category: "Pain relief",
    form: "Tablet",
    strength: "500mg",
    sku: "PAR-500-TAB",
    price: 35,
    stock: 620,
    status: "Active",
    prescriptionRequired: false,
  },
  {
    id: "MED-1006",
    name: "Omeprazole",
    genericName: "Omeprazole magnesium",
    initials: "OM",
    category: "Digestive health",
    form: "Capsule",
    strength: "20mg",
    sku: "OME-20-CAP",
    price: 210,
    stock: 36,
    status: "Low stock",
    prescriptionRequired: false,
  },
  {
    id: "MED-1007",
    name: "Cetirizine",
    genericName: "Cetirizine hydrochloride",
    initials: "CE",
    category: "Allergy",
    form: "Tablet",
    strength: "10mg",
    sku: "CET-10-TAB",
    price: 75,
    stock: 185,
    status: "Inactive",
    prescriptionRequired: false,
  },
];
