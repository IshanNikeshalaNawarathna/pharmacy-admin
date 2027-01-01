export type PrescriptionStatus = "Pending" | "In review" | "Approved" | "Rejected";
export type PrescriptionPriority = "Urgent" | "Normal";

export interface MockPrescription {
  id: string;
  patient: string;
  initials: string;
  orderId: string;
  doctor: string;
  submitted: string;
  time: string;
  status: PrescriptionStatus;
  priority: PrescriptionPriority;
  medicine: string;
  fileName: string;
  fileType: "PDF" | "Image";
}

export const MOCK_PRESCRIPTIONS: MockPrescription[] = [
  {
    id: "RX-2051",
    patient: "Nimal Perera",
    initials: "NP",
    orderId: "ORD-1048",
    doctor: "Dr. A. Jayasinghe",
    submitted: "Jan 1, 2027",
    time: "7:32 PM",
    status: "Pending",
    priority: "Urgent",
    medicine: "Atorvastatin 20mg",
    fileName: "prescription-rx2051.pdf",
    fileType: "PDF",
  },
  {
    id: "RX-2050",
    patient: "Amal Silva",
    initials: "AS",
    orderId: "ORD-1046",
    doctor: "Dr. Priyantha M.",
    submitted: "Jan 1, 2027",
    time: "5:21 PM",
    status: "In review",
    priority: "Normal",
    medicine: "Metformin 500mg",
    fileName: "prescription-rx2050.jpg",
    fileType: "Image",
  },
  {
    id: "RX-2049",
    patient: "Ruwan Dissanayake",
    initials: "RD",
    orderId: "ORD-1044",
    doctor: "Dr. S. Wickramasinghe",
    submitted: "Jan 1, 2027",
    time: "3:55 PM",
    status: "Approved",
    priority: "Normal",
    medicine: "Amlodipine 5mg",
    fileName: "prescription-rx2049.pdf",
    fileType: "PDF",
  },
  {
    id: "RX-2048",
    patient: "Kasuni Jayawardena",
    initials: "KJ",
    orderId: "ORD-1039",
    doctor: "Dr. N. Fernando",
    submitted: "Dec 31, 2026",
    time: "10:14 PM",
    status: "Rejected",
    priority: "Normal",
    medicine: "Salbutamol inhaler",
    fileName: "prescription-rx2048.pdf",
    fileType: "PDF",
  },
  {
    id: "RX-2047",
    patient: "Malsha Gunasekara",
    initials: "MG",
    orderId: "ORD-1038",
    doctor: "Dr. A. Jayasinghe",
    submitted: "Dec 31, 2026",
    time: "8:42 PM",
    status: "In review",
    priority: "Urgent",
    medicine: "Azithromycin 250mg",
    fileName: "prescription-rx2047.jpg",
    fileType: "Image",
  },
  {
    id: "RX-2046",
    patient: "Dilini Rathnayake",
    initials: "DR",
    orderId: "ORD-1037",
    doctor: "Dr. Priyantha M.",
    submitted: "Dec 31, 2026",
    time: "6:18 PM",
    status: "Approved",
    priority: "Normal",
    medicine: "Omeprazole 20mg",
    fileName: "prescription-rx2046.pdf",
    fileType: "PDF",
  },
];
