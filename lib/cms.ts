export interface CmsPage {
  id: string;
  title: string;
  slug: string;
  h1: string;
  subtitle: string;
  ctaLabel: string;
  body: string;
  updatedAt: string;
}

export interface CmsPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "published" | "draft";
  featuredImage: string;
  featuredAlt?: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
}

export interface CmsMedia {
  id: string;
  name: string;
  url: string;
  alt: string;
  sizeLabel: string;
  targetPage?: string;
  targetSection?: string;
  category?: string;
  title?: string;
  createdAt: string;
}

export interface CmsSettings {
  brandName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
  vercelDeployHook: string;
}

export const defaultPages: CmsPage[] = [
  {
    id: "home",
    title: "Home",
    slug: "/",
    h1: "Executive serviced suites built for extended stays",
    subtitle:
      "Fully serviced, home-like suites for your teams at Plot 152, Sector 51, Gurugram—built for extended business stays.",
    ctaLabel: "Reserve a Suite",
    body: "Property Features, Residence Features of Each Suite, Location & Proximity.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "gallery",
    title: "Gallery & Suites",
    slug: "/gallery",
    h1: "Property & Suite Gallery",
    subtitle: "Preview our corporate suites, living lounges, modular kitchens, and Sector 51 neighbourhood.",
    ctaLabel: "View Tariff & Book",
    body: "Filterable gallery grid + Rooms Types & Tariff showcase.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tariff",
    title: "Suites Tariff",
    slug: "/tariff",
    h1: "Suites Tariff",
    subtitle: "Live availability and indicative tariffs for Executive Studio, 1 BHK, and 2 BHK suites.",
    ctaLabel: "Book Online Now",
    body: "Monthly Corporate & Daily Executive rates + Standard Suite Specifications.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "about",
    title: "About & Care",
    slug: "/about",
    h1: "Gurugram's Premier Corporate & Service Residence",
    subtitle: "Strategically located at Plot 152, Sector 51 for corporate executives, project teams, and medical guests.",
    ctaLabel: "Book Your Stay",
    body: "Reliability, Transparency, Care.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "contact",
    title: "Contact Us & Booking",
    slug: "/contact",
    h1: "Inquire or Book Your Stay",
    subtitle: "Our team is ready to assist with corporate bookings, extended stays, and medical accommodation requests.",
    ctaLabel: "Pay & Confirm Booking",
    body: "Online Suite Booking + Corporate Bulk Enquiry + Map.",
    updatedAt: new Date().toISOString(),
  },
];

export const defaultPosts: CmsPost[] = [
  {
    id: "post-1",
    title: "Why Corporate Teams Prefer Serviced Apartments Over Hotels in Sector 51, Gurugram",
    slug: "corporate-teams-serviced-apartments-sector-51-gurugram",
    category: "Corporate Stays",
    status: "published",
    featuredImage: "/images/royalens/royalens-7.png",
    content:
      "For consulting, IT, and project teams visiting Gurugram for 30 days or more, traditional hotel rooms often feel cramped. Serviced apartments at Plot 152, Sector 51 offer dedicated work desks, high-speed fiber Wi-Fi, and full kitchens.",
    metaTitle: "Corporate Serviced Apartments Sector 51 Gurugram | The Royalens",
    metaDescription: "Why enterprise teams choose serviced apartments in Sector 51 Gurugram over hotels.",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "post-2",
    title: "Staying Near Artemis Hospital & Mall Fifty One: A Guide for Visiting Executives",
    slug: "staying-near-artemis-hospital-mall-fifty-one-gurugram",
    category: "Location & Connectivity",
    status: "published",
    featuredImage: "/images/royalens/royalens-3.png",
    content:
      "Situated next to Mall Fifty One and close to Artemis Hospital, The Royalens Suites provides quick access to Cyber City, Sohna Road, and Golf Course Extension Road.",
    metaTitle: "Serviced Apartments Near Artemis Hospital Gurugram",
    metaDescription: "Connectivity guide for executives staying at Sector 51 Gurugram.",
    updatedAt: new Date().toISOString(),
  },
];

export const defaultMedia: CmsMedia[] = [
  // Home
  { id: "m1", name: "royalens-hero.png", url: "/images/royalens-hero.png", alt: "The Royalens Suites Hero", sizeLabel: "1920x1080", targetPage: "Home", targetSection: "Hero", createdAt: new Date().toISOString() },
  { id: "h-bed", name: "daffodil-1.webp", url: "/images/royalens/royalens-2.png", alt: "Bedroom", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  { id: "h-desk", name: "daffodil-7.webp", url: "/images/royalens/royalens-8.png", alt: "Study Desk", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  { id: "h-liv", name: "daffodil-6.webp", url: "/images/royalens/royalens-7.png", alt: "Living Room & Dining", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  { id: "h-wash", name: "daffodil-5.webp", url: "/images/royalens/royalens-6.png", alt: "Modern Washroom", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  { id: "h-kit", name: "daffodil-3.webp", url: "/images/royalens/royalens-4.png", alt: "Modular Kitchen", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  { id: "h-bal", name: "daffodil-8.webp", url: "/images/royalens/royalens-9.png", alt: "Private Balcony", sizeLabel: "1200x800", targetPage: "Home", targetSection: "Residence Features", createdAt: new Date().toISOString() },
  // Gallery & Suites
  { id: "g1", name: "daffodil-1.webp", url: "/images/royalens/royalens-2.png", alt: "1 BHK Master Bedroom", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  { id: "g2", name: "daffodil-6.webp", url: "/images/royalens/royalens-7.png", alt: "Executive Living Lounge", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  { id: "g3", name: "daffodil-3.webp", url: "/images/royalens/royalens-4.png", alt: "Modular Kitchen", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  { id: "g4", name: "daffodil-7.webp", url: "/images/royalens/royalens-8.png", alt: "Executive Studio Suite", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  { id: "g5", name: "daffodil-8.webp", url: "/images/royalens/royalens-9.png", alt: "2 BHK Executive Residence", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  { id: "g6", name: "daffodil-2.webp", url: "/images/royalens/royalens-3.png", alt: "The Royalens Facade & Lobby", sizeLabel: "1200x800", targetPage: "Gallery & Suites", targetSection: "Gallery Grid", createdAt: new Date().toISOString() },
  // Suites Tariff
  { id: "t1", name: "daffodil-6.webp", url: "/images/royalens/royalens-7.png", alt: "Executive Studio Suite", sizeLabel: "1200x800", targetPage: "Suites Tariff", targetSection: "Tariff Cards", createdAt: new Date().toISOString() },
  { id: "t2", name: "daffodil-8.webp", url: "/images/royalens/royalens-9.png", alt: "1 BHK Corporate Suite", sizeLabel: "1200x800", targetPage: "Suites Tariff", targetSection: "Tariff Cards", createdAt: new Date().toISOString() },
  { id: "t3", name: "daffodil-3.webp", url: "/images/royalens/royalens-4.png", alt: "2 BHK Executive Residence", sizeLabel: "1200x800", targetPage: "Suites Tariff", targetSection: "Tariff Cards", createdAt: new Date().toISOString() },
  // About & Care
  { id: "a1", name: "daffodil-6.webp", url: "/images/royalens/royalens-7.png", alt: "About & Care Hero", sizeLabel: "1200x800", targetPage: "About & Care", targetSection: "Hero", createdAt: new Date().toISOString() },
];

export const defaultSettings: CmsSettings = {
  brandName: "The Royalens Suites & Service Apartments",
  phone: "+91 9773990051",
  whatsapp: "https://wa.me/919910391900",
  email: "theroyalenssuites@gmail.com",
  address: "Plot 152, Sector 51, Gurgaon (Gurugram), Haryana 122003",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  linkedin: "https://linkedin.com",
  youtube: "https://youtube.com",
  metaTitle: "The Royalens Suites & Service Apartments | Sector 51, Gurugram",
  metaDescription: "Executive serviced suites built for extended stays at Plot 152, Sector 51, Gurugram.",
  vercelDeployHook: "",
};
