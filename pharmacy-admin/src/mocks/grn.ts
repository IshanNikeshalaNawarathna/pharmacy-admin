export type GrnStatus = "Draft" | "Completed" | "Cancelled";

export interface MockGrnLine {
  medicine: string;
  sku: string;
  batch: string;
  quantity: number;
  unitCost: number;
  expiry: string;
}

export interface MockGrn {
  id: string;
  purchaseOrder: string;
  supplier: string;
  supplierInvoice: string;
  receivedDate: string;
  warehouse: string;
  status: GrnStatus;
  createdBy: string;
  total: number;
  lines: MockGrnLine[];
}

export const MOCK_GRNS: MockGrn[] = [
  {
    id: "GRN-2027-014",
    purchaseOrder: "PO-2027-082",
    supplier: "Lanka Pharma Distributors",
    supplierInvoice: "LPD-88341",
    receivedDate: "02 Jan 2027",
    warehouse: "Main Warehouse",
    status: "Completed",
    createdBy: "Asha Dias",
    total: 184250,
    lines: [
      { medicine: "Atorvastatin 20mg", sku: "ATV-20-TAB", batch: "ATV2701", quantity: 500, unitCost: 185, expiry: "Jan 2029" },
      { medicine: "Metformin 500mg", sku: "MET-500-TAB", batch: "MET2701", quantity: 300, unitCost: 95, expiry: "Jan 2029" },
    ],
  },
  {
    id: "GRN-2027-013",
    purchaseOrder: "PO-2027-079",
    supplier: "MedSource Lanka",
    supplierInvoice: "MSL-44018",
    receivedDate: "31 Dec 2026",
    warehouse: "Colombo Branch",
    status: "Completed",
    createdBy: "Nimal Perera",
    total: 97600,
    lines: [
      { medicine: "Amlodipine 5mg", sku: "AML-5-TAB", batch: "AML2701", quantity: 400, unitCost: 120, expiry: "Dec 2028" },
      { medicine: "Omeprazole 20mg", sku: "OME-20-CAP", batch: "OME2701", quantity: 200, unitCost: 188, expiry: "Dec 2028" },
    ],
  },
  {
    id: "GRN-2027-012",
    purchaseOrder: "PO-2027-076",
    supplier: "HealthCare Imports",
    supplierInvoice: "",
    receivedDate: "30 Dec 2026",
    warehouse: "Main Warehouse",
    status: "Draft",
    createdBy: "Asha Dias",
    total: 46500,
    lines: [
      { medicine: "Salbutamol Inhaler", sku: "SAL-100-INH", batch: "SAL2701", quantity: 30, unitCost: 1550, expiry: "Jun 2029" },
    ],
  },
  {
    id: "GRN-2026-011",
    purchaseOrder: "PO-2026-071",
    supplier: "City Medical Supply",
    supplierInvoice: "CMS-1190",
    receivedDate: "28 Dec 2026",
    warehouse: "Kandy Branch",
    status: "Cancelled",
    createdBy: "Nimal Perera",
    total: 32000,
    lines: [
      { medicine: "Paracetamol 500mg", sku: "PAR-500-TAB", batch: "PAR2612", quantity: 100, unitCost: 320, expiry: "Dec 2028" },
    ],
  },
];
