export const siteConfig = {
  brand: {
    name: "The Royalens",
    tagline: "Suites & Service Apartments",
    fullName: "The Royalens Suites & Service Apartments",
    description:
      "B2B corporate serviced apartments in Sector 51, Gurugram. Fully serviced, home-like suites built for extended business stays, relocation, and enterprise teams.",
    email: "theroyalenssuites@gmail.com",
    phone: "+91 9773990051",
    whatsappNumber: "+91 9910391900",
    address: "Plot 152, Sector 51, Gurgaon (Gurugram), Haryana 122003",
    shortAddress: "Plot 152, Sector 51, Gurugram",
    officeHours: "Corporate Desk: Mon – Sat, 9:00 AM – 7:00 PM IST | Resident Support: 24x7",
    copyrightYear: 2026,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.theroyalens.in",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Gallery & Suites", href: "/gallery" },
    { label: "Suites Tariff", href: "/tariff" },
    { label: "About & Care", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us & Booking", href: "/contact" },
  ],
  hero: {
    badge: "Designed for Corporate Stays • Sector 51, Gurugram",
    h1: "1-BHK Serviced Apartments for Corporate Stays in Gurugram",
    subheadline:
      "Fully furnished 1-BHK apartments in Sector 51 for employees on business trips, project assignments and relocations. Each apartment has a separate living area, an equipped kitchen and a dedicated work desk.",
    primaryCta: { label: "Request Corporate Rates", href: "/contact" },
    secondaryCta: { label: "Check Availability on WhatsApp", href: "https://wa.me/919910391900" },
    image: "/images/royalens/royalens-2.png",
    imageAlt: "Executive serviced apartment living area at The Royalens Suites, Sector 51 Gurugram",
  },
  trustStrip: [
    "B2B Only",
    "Monthly & Long-Stay Contracts",
    "GST Invoicing",
    "24x7 Support",
    "Dedicated Account Manager",
  ],
  whyRoyalens: [
    {
      title: "Dedicated Corporate Billing",
      description:
        "Consolidated monthly invoicing, GST-compliant tax bills, and flexible credit cycles tailored for enterprise procurement.",
      icon: "FileSpreadsheet",
    },
    {
      title: "Professional Housekeeping",
      description:
        "Scheduled daily or alternate-day housekeeping and linen changes so your executives return to a spotless suite.",
      icon: "Sparkles",
    },
    {
      title: "Fully Equipped Kitchens",
      description:
        "Induction cooktop, microwave, refrigerator, cookware, and dining essentials for comfortable self-catering.",
      icon: "UtensilsCrossed",
    },
    {
      title: "High-Speed Enterprise Wi-Fi",
      description:
        "Reliable high-bandwidth connectivity and dedicated work desks designed for uninterrupted remote work and calls.",
      icon: "Wifi",
    },
    {
      title: "100% Power Backup",
      description:
        "Uninterrupted power supply with full DG backup across all suites, lifts, and common areas.",
      icon: "Zap",
    },
    {
      title: "Secure Premises",
      description:
        "24x7 CCTV surveillance, controlled access, and round-the-clock front-desk support for complete peace of mind.",
      icon: "ShieldCheck",
    },
  ],
  suites: [
    {
      id: "1bhk",
      name: "1 BHK Corporate Suite",
      tag: "Designed for Corporate Stays",
      size: "Approx. 650 sq. ft.",
      bedConfig: "1 King Bed",
      kitchen: "Full Modular Kitchen",
      livingArea: "Separate Living & Dining Room",
      balcony: "Private Balcony",
      capacity: "Up to 2 Adults",
      tariff: "Starting from ₹52,000 / month*",
      image: "/images/royalens/royalens-9.png",
      imageAlt: "1 BHK serviced apartment in Sector 51, Gurugram at The Royalens Suites",
      features: [
        "Separate bedroom & living room",
        "Full kitchen with cookware & dining set",
        "Dedicated workspace & high-speed Wi-Fi",
        "Washing machine (select units) / laundry service",
        "GST-compliant monthly corporate billing",
      ],
    },
  ],
  locationAdvantage: {
    title: "Strategic Sector 51 Location",
    subtitle:
      "Positioned at Plot 152, Sector 51, Gurugram—offering effortless access to major corporate corridors, healthcare, and retail.",
    bullets: [
      { label: "Mall Fifty One", distance: "Walking distance / 2 mins" },
      { label: "Artemis Hospital", distance: "Approx. 5 mins" },
      { label: "Nearest Metro Station (Sector 55-56 / HUDA City Centre)", distance: "Approx. 10–15 mins" },
      { label: "Golf Course Extension Road / SPR / NH-48", distance: "Approx. 5–15 mins" },
      { label: "IGI Airport (New Delhi)", distance: "Approx. 30–40 mins" },
    ],
    nearbyTable: [
      { landmark: "Mall Fifty One", category: "Retail & Dining", time: "2 mins (Next door)" },
      { landmark: "Artemis Hospital", category: "Healthcare", time: "5 mins" },
      { landmark: "Golf Course Extension Road", category: "Corporate Corridor", time: "5–8 mins" },
      { landmark: "Sohna Road / Subhash Chowk", category: "Business Hub", time: "10 mins" },
      { landmark: "HUDA City Centre / Millennium City Centre Metro", category: "Metro", time: "12–15 mins" },
      { landmark: "Cyber City / Udyog Vihar", category: "Corporate Hub", time: "20–25 mins" },
      { landmark: "NH-48 (Delhi–Jaipur Expressway)", category: "Highway", time: "12–15 mins" },
      { landmark: "Indira Gandhi International (IGI) Airport", category: "Airport", time: "30–40 mins" },
    ],
  },
  whoWeServe: [
    {
      title: "Corporates & MNCs",
      description:
        "Long-stay accommodation for visiting leadership, expats, and outstation employees on quarterly or annual contracts.",
      icon: "Building2",
    },
    {
      title: "HR & Relocation Teams",
      description:
        "Smooth landing pads for new hires and relocating families while they transition into permanent housing in Gurugram.",
      icon: "Users",
    },
    {
      title: "Project & Consulting Teams",
      description:
        "Multi-apartment allocations for audit, IT, and consulting teams working on-site in Sector 51, Sohna Road, or Golf Course Ext. Road.",
      icon: "Briefcase",
    },
    {
      title: "Travel Desks & Agencies",
      description:
        "Reliable B2B partner rates, single-window coordination, and transparent GST billing for corporate travel managers.",
      icon: "PlaneTakeoff",
    },
  ],
  bookingSteps: [
    {
      step: "01",
      title: "Share Your Requirement",
      description:
        "Tell us your team size, preferred suite configuration, check-in dates, and contract duration.",
    },
    {
      step: "02",
      title: "Receive Tariff & Agreement",
      description:
        "We share a tailored corporate rate card, GST billing terms, and a streamlined B2B service agreement.",
    },
    {
      step: "03",
      title: "Check-In with a Single POC",
      description:
        "Your dedicated account manager coordinates seamless check-in, housekeeping preferences, and ongoing support.",
    },
  ],
  corporateFeatures: [
    {
      title: "Monthly & Long-Stay Contracts",
      description: "Flexible 30-day, quarterly, and annual corporate lease structures with predictable pricing.",
    },
    {
      title: "Bulk & Multi-Suite Allocations",
      description: "Block-book multiple Studio, 1 BHK, or 2 BHK suites for incoming project cohorts.",
    },
    {
      title: "GST-Compliant Invoicing",
      description: "Clean, audit-ready tax invoices with your company GSTIN and consolidated monthly statements.",
    },
    {
      title: "Flexible Billing Cycles",
      description: "Monthly or milestone-based corporate billing tailored to your accounts payable workflow.",
    },
    {
      title: "Relocation & Onboarding Support",
      description: "Comfortable, home-like environments that help relocating employees settle in from day one.",
    },
    {
      title: "Housekeeping & Laundry Schedules",
      description: "Consistent cleaning, linen rotation, and optional laundry services included in corporate plans.",
    },
    {
      title: "Optional Airport Transfers",
      description: "Pre-arranged cab pickups from IGI Airport or railway stations on request.",
    },
    {
      title: "Meals on Request",
      description: "Breakfast and tiffin/meal plans available on request for busy corporate schedules.",
    },
  ],
  amenities: {
    inSuite: [
      { name: "Fully Equipped Kitchen", description: "Induction cooktop, microwave, refrigerator, and utensils", icon: "UtensilsCrossed" },
      { name: "Split Air Conditioning", description: "Climate-controlled bedrooms and living areas", icon: "Wind" },
      { name: "High-Speed Wi-Fi", description: "Reliable broadband for video calls and remote work", icon: "Wifi" },
      { name: "Dedicated Work Desk", description: "Ergonomic seating and task lighting", icon: "Laptop" },
      { name: "Smart LED TV", description: "Entertainment with major streaming-ready connectivity", icon: "Tv" },
      { name: "Fresh Linen & Towels", description: "Crisp hotel-grade bedding rotated regularly", icon: "BedDouble" },
    ],
    property: [
      { name: "100% Power Backup", description: "Uninterrupted DG backup for suites and common areas", icon: "Zap" },
      { name: "Elevator Access", description: "Modern lift serving all residential floors", icon: "ArrowUpDown" },
      { name: "CCTV & 24x7 Security", description: "Monitored entry points and round-the-clock security", icon: "ShieldCheck" },
      { name: "Dedicated Parking", description: "On-site parking space for residents and visitors", icon: "Car" },
      { name: "Daily Housekeeping", description: "Trained staff maintaining hygiene and order", icon: "Sparkles" },
    ],
    services: [
      { name: "Laundry Assistance", description: "In-house or partner laundry and pressing on request", icon: "Shirt" },
      { name: "24x7 Front Desk", description: "Round-the-clock assistance for check-ins and queries", icon: "Clock" },
      { name: "Corporate Concierge", description: "Local guidance, courier handling, and stay support", icon: "Bell" },
      { name: "Cab & Airport Transfers", description: "Pre-booked corporate cabs on request", icon: "CarFront" },
    ],
  },
  gallery: [
    {
        "id": 1,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/bathroom.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 2,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/bedroom-1.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 3,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/bedroom-2.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 4,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Bedroom.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 5,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Bedroom1.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 6,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Bedroom2.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 7,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Bright-Clean-Modern-L-Shaped-Kitchen.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 8,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/Bright-Contemporary-Bathroom-with-Blue-Mirror-Glow.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 9,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Bright-Cozy-Bedroom-with-Green-Bed.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 10,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/Bright-Marble-Bathroom-with-Yellow-Shower-Curtain.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 11,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Bright-Modern-Hotel-Bedroom-Retreat.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 12,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Elegant-Curtains-in-a-Golden-Elevator.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 13,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Emerald-Green-Hotel-Bedroom.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 14,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Lift.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 15,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/LIving-Area-3.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 16,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Living-Area.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 17,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/Modern-Bathroom-Mirror-and-Sink-Area.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 18,
        "category": "Property",
        "title": "The Royalens Building & Parking",
        "src": "/images/royalens-gallery/Modern-Gray-Residential-Building-Facade.webp",
        "alt": "The Royalens Building & Parking at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 19,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Modern-Green-Accent-Bedroom.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 20,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Modern-Green-Tufted-Bedroom.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 21,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Modern-L-Shaped-Kitchen-with-Pink-Accents.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 22,
        "category": "Property",
        "title": "The Royalens Building & Parking",
        "src": "/images/royalens-gallery/parking-area.webp",
        "alt": "The Royalens Building & Parking at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 23,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Polished-Marble-Entrance-with-Planters.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 24,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Polished-Modern-Apartment-Interior.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 25,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Polished-Modern-Bedroom-Retreat.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 26,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Polished-Modern-Kitchen-with-Taupe-Cabinets.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 27,
        "category": "Property",
        "title": "The Royalens Building & Parking",
        "src": "/images/royalens-gallery/reception.webp",
        "alt": "The Royalens Building & Parking at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 28,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Vibrant-Modern-Living-Room-Interior.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 29,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Warm-Lit-Open-Garage-Lobby.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 30,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Warm-Modern-Bedroom-Interior.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 31,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Warm-Modern-Bedroom-with-Mustard-Throw.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 32,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Warm-Modern-Blue-and-Mustard-Interior.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 33,
        "category": "Suites",
        "title": "1 BHK Master Bedroom",
        "src": "/images/royalens-gallery/Warm-Modern-Hotel-Bedroom-Retreat.webp",
        "alt": "1 BHK Master Bedroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 34,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Warm-Modern-Kitchen-at-Dusk.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 35,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Warm-Modern-Kitchen-Living-Interior.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 36,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-and-Dining-Space.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 37,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Corner.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 38,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-and-Kitchen--1-.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 39,
        "category": "Kitchen",
        "title": "Fully Equipped Modular Kitchen",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-and-Kitchen.webp",
        "alt": "Fully Equipped Modular Kitchen at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 40,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-Retreat.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 41,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-with-Balcony-View.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 42,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-with-Blue-Sofa.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 43,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-with-Colorful-Accents.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 44,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-with-Colorful-Art.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 45,
        "category": "Living",
        "title": "1 BHK Living Room & Dining Area",
        "src": "/images/royalens-gallery/Warm-Modern-Living-Room-with-Floral-Coffee-Table.webp",
        "alt": "1 BHK Living Room & Dining Area at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 46,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/Warm-Modern-Marble-Bathroom.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 47,
        "category": "Suites",
        "title": "1 BHK Corporate Suite",
        "src": "/images/royalens-gallery/Warm-Reflective-Elevator-Lobby.webp",
        "alt": "1 BHK Corporate Suite at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 48,
        "category": "Property",
        "title": "Private Balcony & View",
        "src": "/images/royalens-gallery/Warmly-Lit-Modern-Balcony-Corridor--1-.webp",
        "alt": "Private Balcony & View at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 49,
        "category": "Property",
        "title": "Private Balcony & View",
        "src": "/images/royalens-gallery/Warmly-Lit-Modern-Balcony-Corridor.webp",
        "alt": "Private Balcony & View at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 50,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/Warmly-Lit-Modern-Marble-Bathroom.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 51,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/washroom-1.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    },
    {
        "id": 52,
        "category": "Property",
        "title": "Modern En-Suite Bathroom",
        "src": "/images/royalens-gallery/washroom.webp",
        "alt": "Modern En-Suite Bathroom at The Royalens Suites, Sector 51, Gurugram"
    }
],
};
