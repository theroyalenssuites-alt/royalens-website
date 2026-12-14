export type SuiteStatus = "Available" | "Occupied" | "Sold Out";

export interface SuiteItem {
  id: string;
  name: string;
  tag: string;
  size: string;
  capacity: string;
  monthlyRate: number;
  dailyRate: number;
  availableUnits: number;
  status: SuiteStatus;
  image: string;
  features: string[];
}

export interface BookingRecord {
  id: string;
  guestName: string;
  companyName: string;
  email: string;
  phone: string;
  suiteId: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  amount: number;
  gstAmount: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending";
  bookingStatus: "Confirmed" | "Checked-In" | "Checked-Out" | "Cancelled";
  createdAt: string;
}

export const defaultSuites: SuiteItem[] = [
  {
    id: "1bhk",
    name: "1 BHK Corporate Suite",
    tag: "Designed for Corporate Stays",
    size: "650 sq. ft.",
    capacity: "Up to 2 Adults",
    monthlyRate: 52000,
    dailyRate: 3000,
    availableUnits: 8,
    status: "Available",
    image: "/images/royalens/royalens-9.png",
    features: [
      "Separate bedroom & living room",
      "Full modular kitchen with cookware",
      "Dedicated workspace & private balcony",
      "GST-compliant monthly corporate billing",
    ],
  },
];

export const defaultBookings: BookingRecord[] = [
  {
    id: "RYL-2026-101",
    guestName: "Rahul Sharma",
    companyName: "TechNova Consulting Pvt. Ltd.",
    email: "rahul.sharma@technova.in",
    phone: "+91 98110 22334",
    suiteId: "1bhk",
    suiteName: "1 BHK Corporate Suite",
    checkIn: "2026-12-10",
    checkOut: "2027-01-10",
    guests: 1,
    amount: 52000,
    gstAmount: 6240,
    totalAmount: 58240,
    paymentMethod: "UPI / Corporate Card",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    createdAt: "2026-12-04T10:30:00Z",
  },
];

const SUITES_KEY = "royalens_suites_v1";
const BOOKINGS_KEY = "royalens_bookings_v1";

export function getSuites(): SuiteItem[] {
  if (typeof window === "undefined") return defaultSuites;
  try {
    const raw = localStorage.getItem(SUITES_KEY);
    return raw ? JSON.parse(raw) : defaultSuites;
  } catch {
    return defaultSuites;
  }
}

export function saveSuites(suites: SuiteItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SUITES_KEY, JSON.stringify(suites));
}

export function getBookings(): BookingRecord[] {
  if (typeof window === "undefined") return defaultBookings;
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : defaultBookings;
  } catch {
    return defaultBookings;
  }
}

export function saveBookings(bookings: BookingRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}
