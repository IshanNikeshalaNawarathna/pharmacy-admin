export type DeliveryStatus = "Active" | "Limited" | "Inactive";

export interface MockDeliveryZone {
  id: string;
  name: string;
  districts: string[];
  cities: number;
  fee: number;
  freeDeliveryAt: number;
  eta: string;
  courierCount: number;
  status: DeliveryStatus;
}

export const MOCK_DELIVERY_ZONES: MockDeliveryZone[] = [
  {
    id: "ZONE-CMB",
    name: "Colombo Metro",
    districts: ["Colombo"],
    cities: 18,
    fee: 250,
    freeDeliveryAt: 5000,
    eta: "Same day",
    courierCount: 14,
    status: "Active",
  },
  {
    id: "ZONE-GMP",
    name: "Gampaha District",
    districts: ["Gampaha"],
    cities: 24,
    fee: 350,
    freeDeliveryAt: 6000,
    eta: "1–2 days",
    courierCount: 9,
    status: "Active",
  },
  {
    id: "ZONE-KDY",
    name: "Central Province",
    districts: ["Kandy", "Nuwara Eliya", "Matale"],
    cities: 31,
    fee: 450,
    freeDeliveryAt: 7500,
    eta: "2–3 days",
    courierCount: 7,
    status: "Limited",
  },
  {
    id: "ZONE-SOU",
    name: "Southern Province",
    districts: ["Galle", "Matara", "Hambantota"],
    cities: 27,
    fee: 500,
    freeDeliveryAt: 8000,
    eta: "2–4 days",
    courierCount: 6,
    status: "Active",
  },
  {
    id: "ZONE-NOR",
    name: "Northern Province",
    districts: ["Jaffna", "Kilinochchi", "Mannar"],
    cities: 16,
    fee: 650,
    freeDeliveryAt: 10000,
    eta: "3–5 days",
    courierCount: 3,
    status: "Limited",
  },
  {
    id: "ZONE-EAS",
    name: "Eastern Province",
    districts: ["Batticaloa", "Trincomalee", "Ampara"],
    cities: 19,
    fee: 600,
    freeDeliveryAt: 9000,
    eta: "3–5 days",
    courierCount: 4,
    status: "Inactive",
  },
];
