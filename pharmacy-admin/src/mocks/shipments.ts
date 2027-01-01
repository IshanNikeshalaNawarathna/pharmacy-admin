export type ShipmentStatus = "Preparing" | "In transit" | "Out for delivery" | "Delivered" | "Returned";

export interface MockShipment {
  id: string;
  orderId: string;
  customer: string;
  initials: string;
  destination: string;
  carrier: "DHL" | "Domex" | "Pronto" | "LankaCourier";
  tracking: string;
  dispatched: string;
  eta: string;
  status: ShipmentStatus;
  parcels: number;
}

export const MOCK_SHIPMENTS: MockShipment[] = [
  {
    id: "SHP-6011",
    orderId: "ORD-1045",
    customer: "Kasuni Jayawardena",
    initials: "KJ",
    destination: "Galle",
    carrier: "Domex",
    tracking: "DMX-884102",
    dispatched: "Jan 1, 2027",
    eta: "Jan 3, 2027",
    status: "In transit",
    parcels: 1,
  },
  {
    id: "SHP-6010",
    orderId: "ORD-1044",
    customer: "Ruwan Dissanayake",
    initials: "RD",
    destination: "Kurunegala",
    carrier: "LankaCourier",
    tracking: "LC-332184",
    dispatched: "Dec 31, 2026",
    eta: "Jan 1, 2027",
    status: "Delivered",
    parcels: 2,
  },
  {
    id: "SHP-6009",
    orderId: "ORD-1046",
    customer: "Amal Silva",
    initials: "AS",
    destination: "Kandy",
    carrier: "Pronto",
    tracking: "PR-770291",
    dispatched: "Jan 1, 2027",
    eta: "Jan 2, 2027",
    status: "Out for delivery",
    parcels: 2,
  },
  {
    id: "SHP-6008",
    orderId: "ORD-1047",
    customer: "Samantha Fernando",
    initials: "SF",
    destination: "Gampaha",
    carrier: "DHL",
    tracking: "DHL-551883",
    dispatched: "Not yet",
    eta: "Jan 3, 2027",
    status: "Preparing",
    parcels: 1,
  },
  {
    id: "SHP-6007",
    orderId: "ORD-1042",
    customer: "Tharindu Madushanka",
    initials: "TM",
    destination: "Negombo",
    carrier: "Domex",
    tracking: "DMX-881220",
    dispatched: "Dec 29, 2026",
    eta: "Jan 1, 2027",
    status: "Returned",
    parcels: 1,
  },
];
