import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search, Heart, Bed, Bath, Maximize2, MapPin, Phone, Mail, MessageCircle,
  Calendar, ChevronDown, ChevronRight, ChevronLeft, Menu, X, Star, Building2,
  Home as HomeIcon, Landmark, Trees, Warehouse, Sparkles, Send, Check,
  SlidersHorizontal, LayoutGrid, List as ListIcon, ArrowUpRight, Quote,
  Facebook, Instagram, Linkedin, Twitter, Calculator, Bot, ShieldCheck,
  Award, Users, MapPinned, TrendingUp
} from "lucide-react";

/* ---------------------------------------------------------------
   NESTORA REALTY — token system
   Color:
     --ink      #14213D  deep navy — dark sections, headline text
     --stone    #F6F4EF  warm stone white — page background
     --stone-2  #EDEAE2  recessed panels
     --line     #DDD6C8  hairline borders
     --charcoal #22262B  body copy
     --brass    #A6763E  primary accent (burnished brass, not terracotta)
     --brass-dk #7E5A2E  accent hover/dark
     --sage     #5B6B57  secondary accent (verified / eco / success)
   Type:
     Display — Fraunces (serif, editorial, used only for headlines)
     Body    — Inter
     Data    — JetBrains Mono (prices, IDs, stats — numbers get their own voice)
   Signature: the "Market Pulse" ticker — a marquee of live-style listing
   prices in mono type beneath the hero, echoing a trading-floor ticker
   re-purposed for property prices. Reinforces "trusted / data-backed".
------------------------------------------------------------------*/

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');`;

/* ---------------------------------------------------------------- DATA */

const PROPERTIES = [
  {
    id: "NR-1042",
    name: "Modern Skyline Residence",
    type: "Apartment",
    listingType: "Buy",
    price: 12500000,
    priceLabel: "₹1.25 Cr",
    location: "Sector 62, Noida",
    city: "Noida",
    beds: 3,
    baths: 3,
    area: 1850,
    status: "Ready to Move",
    furnished: "Semi-Furnished",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "A light-filled three-bedroom residence on the 21st floor with uninterrupted skyline views. Floor-to-ceiling glazing, engineered oak flooring and a chef-oriented kitchen make this a rare turnkey opportunity in Sector 62.",
    amenities: ["Clubhouse", "Infinity Pool", "Gym", "24x7 Security", "Power Backup", "Covered Parking", "Kids' Play Area", "Landscaped Gardens"],
    agent: "Arjun Mehta",
    featured: true,
    year: 2022
  },
  {
    id: "NR-1078",
    name: "Luxury Garden Villa",
    type: "Villa",
    listingType: "Buy",
    price: 28500000,
    priceLabel: "₹2.85 Cr",
    location: "Golf Course Road, Gurugram",
    city: "Gurugram",
    beds: 5,
    baths: 5,
    area: 4200,
    status: "Ready to Move",
    furnished: "Fully Furnished",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "An estate-scale villa set behind private hedges on Golf Course Road, with a heated plunge pool, a double-height living room and a landscaped lawn built for entertaining. Five ensuite bedrooms and a separate staff wing.",
    amenities: ["Private Pool", "Home Theatre", "Landscaped Lawn", "Servant Quarters", "4-Car Garage", "Smart Home", "Solar Backup", "Gated Community"],
    agent: "Priya Sharma",
    featured: true,
    year: 2020
  },
  {
    id: "NR-1103",
    name: "Urban Heights Apartment",
    type: "Apartment",
    listingType: "Buy",
    price: 7800000,
    priceLabel: "₹78 Lakh",
    location: "Indirapuram, Ghaziabad",
    city: "Ghaziabad",
    beds: 2,
    baths: 2,
    area: 1120,
    status: "Under Construction",
    furnished: "Unfurnished",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "A well-planned two-bedroom home in one of Indirapuram's most connected micro-markets, minutes from NH-24 and the metro corridor. Ideal for first-time buyers and young families.",
    amenities: ["Gym", "24x7 Security", "Power Backup", "Covered Parking", "Kids' Play Area", "Rainwater Harvesting"],
    agent: "Arjun Mehta",
    featured: true,
    year: 2025
  },
  {
    id: "NR-1156",
    name: "Premium Lakeview Villa",
    type: "Villa",
    listingType: "Buy",
    price: 34000000,
    priceLabel: "₹3.40 Cr",
    location: "Greater Noida",
    city: "Greater Noida",
    beds: 4,
    baths: 4,
    area: 3600,
    status: "Ready to Move",
    furnished: "Semi-Furnished",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "Facing a private stretch of water, this four-bedroom villa pairs a warm, materials-led interior with generous outdoor decking and a private jetty-style terrace — a quiet retreat inside the Greater Noida corridor.",
    amenities: ["Lake View", "Private Terrace", "Gym", "24x7 Security", "Clubhouse", "Covered Parking", "Landscaped Gardens"],
    agent: "Priya Sharma",
    featured: true,
    year: 2021
  },
  {
    id: "NR-1187",
    name: "Cedar Court Independent House",
    type: "Independent House",
    listingType: "Buy",
    price: 15900000,
    priceLabel: "₹1.59 Cr",
    location: "Vaishali, Ghaziabad",
    city: "Ghaziabad",
    beds: 4,
    baths: 3,
    area: 2400,
    status: "Ready to Move",
    furnished: "Unfurnished",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "A four-bedroom independent house on a corner plot in Vaishali, with an independent terrace floor that can be rented separately or used as a home office.",
    amenities: ["Private Terrace", "Covered Parking", "Power Backup", "Garden", "Servant Quarters"],
    agent: "Arjun Mehta",
    featured: false,
    year: 2018
  },
  {
    id: "NR-1210",
    name: "Whitegate Business Suites",
    type: "Commercial",
    listingType: "Commercial",
    price: 9600000,
    priceLabel: "₹96 Lakh",
    location: "Sector 132, Noida Expressway",
    city: "Noida",
    beds: 0,
    baths: 2,
    area: 1500,
    status: "Ready to Move",
    furnished: "Bare Shell",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "Grade-A office suites on the Noida Expressway with double-height lobbies, a 3:1000 sq ft parking ratio and direct expressway visibility — suited to HQ or client-facing teams.",
    amenities: ["Central AC", "24x7 Power Backup", "Cafeteria", "Ample Parking", "High-Speed Elevators", "CCTV Surveillance"],
    agent: "Priya Sharma",
    featured: false,
    year: 2023
  },
  {
    id: "NR-1244",
    name: "Meadow Plot 220",
    type: "Plot",
    listingType: "Buy",
    price: 6200000,
    priceLabel: "₹62 Lakh",
    location: "Yamuna Expressway, Greater Noida",
    city: "Greater Noida",
    beds: 0,
    baths: 0,
    area: 2000,
    status: "Ready to Register",
    furnished: "—",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500382000539-2ae4fb98c8f9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508481131699-4bd80c1e5024?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "A clear-title residential plot on the Yamuna Expressway corridor, close to the upcoming Noida International Airport — a straightforward, appreciation-led investment.",
    amenities: ["Gated Layout", "Wide Roads", "Underground Wiring", "Park Facing"],
    agent: "Arjun Mehta",
    featured: false,
    year: 2024
  },
  {
    id: "NR-1266",
    name: "Rosewood 3BHK for Rent",
    type: "Apartment",
    listingType: "Rent",
    price: 45000,
    priceLabel: "₹45,000/mo",
    location: "DLF Phase 4, Gurugram",
    city: "Gurugram",
    beds: 3,
    baths: 2,
    area: 1650,
    status: "Ready to Move",
    furnished: "Fully Furnished",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1600&auto=format&fit=crop"
    ],
    description: "A fully furnished three-bedroom apartment in DLF Phase 4, move-in ready with premium modular interiors — ideal for relocating professionals and families.",
    amenities: ["Fully Furnished", "Gym", "Pool", "24x7 Security", "Covered Parking", "Power Backup"],
    agent: "Priya Sharma",
    featured: false,
    year: 2023
  }
];

const CATEGORIES = [
  { name: "Apartments", icon: Building2, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop", count: 214 },
  { name: "Villas", icon: HomeIcon, img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop", count: 86 },
  { name: "Independent Houses", icon: Warehouse, img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop", count: 97 },
  { name: "Plots", icon: Trees, img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop", count: 63 },
  { name: "Commercial Properties", icon: Landmark, img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop", count: 41 },
  { name: "Luxury Properties", icon: Sparkles, img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800&auto=format&fit=crop", count: 52 }
];

const AGENTS = [
  {
    name: "Arjun Mehta",
    role: "Senior Property Consultant",
    areas: "Noida · Greater Noida · Ghaziabad",
    listed: 128,
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
    phone: "+91 98100 22456"
  },
  {
    name: "Priya Sharma",
    role: "Luxury Property Specialist",
    areas: "Gurugram · Golf Course Road · DLF Phases",
    listed: 94,
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
    phone: "+91 98100 77812"
  },
  {
    name: "Kabir Anand",
    role: "Commercial Leasing Advisor",
    areas: "Noida Expressway · Sector 132 · Sector 62",
    listed: 61,
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
    phone: "+91 98100 55901"
  }
];

const TESTIMONIALS = [
  {
    name: "Rohit & Kavya Sinha",
    role: "Bought a villa in Gurugram",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    text: "Nestora made our home search incredibly simple. The team understood exactly what we were looking for and never once pushed a property that didn't fit."
  },
  {
    name: "Ananya Kapoor",
    role: "Bought an apartment in Noida",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    text: "From the first site visit to registration, Priya kept us informed at every step. It genuinely felt like she was on our side of the table."
  },
  {
    name: "Deepak Verma",
    role: "Leased a commercial suite",
    rating: 4,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    text: "We needed an office fast. Kabir shortlisted three suites that all matched our brief and we signed within two weeks."
  },
  {
    name: "Meher & Sanjay Oberoi",
    role: "Sold a plot in Greater Noida",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop",
    text: "Listing was effortless — Nestora handled the enquiries and we had a serious buyer within ten days of going live."
  }
];

const LOCATIONS = ["Noida", "Gurugram", "Delhi", "Ghaziabad", "Greater Noida"];
const PROPERTY_TYPES = ["Apartment", "Villa", "Independent House", "Plot", "Commercial"];

const fmtINR = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

/* ------------------------------------------------------------ HELPERS */

function useToast() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  const show = (message, tone = "success") => {
    clearTimeout(timerRef.current);
    setToast({ message, tone });
    timerRef.current = setTimeout(() => setToast(null), 3200);
  };
  return [toast, show];
}

/* =================================================================
   ROOT APP
================================================================= */
export default function App() {
  const [page, setPage] = useState("home");
  const [activePropertyId, setActivePropertyId] = useState(PROPERTIES[0].id);
  const [favorites, setFavorites] = useState(new Set());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchIntent, setSearchIntent] = useState(null);
  const [toast, showToast] = useToast();

  const navigate = (target, opts = {}) => {
    if (target === "property" && opts.id) setActivePropertyId(opts.id);
    if (target === "search" && opts.intent) setSearchIntent(opts.intent);
    setPage(target);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast("Removed from saved properties", "neutral");
      } else {
        next.add(id);
        showToast("Saved to your shortlist", "success");
      }
      return next;
    });
  };

  const activeProperty = PROPERTIES.find((p) => p.id === activePropertyId) || PROPERTIES[0];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "var(--stone)", color: "var(--charcoal)", minHeight: "100vh" }}>
      <style>{`
        ${FONT_IMPORT}
        :root{
          --ink:#14213D; --ink-soft:#1F2E52;
          --stone:#F6F4EF; --stone-2:#EDEAE2; --stone-3:#E4DFD3;
          --line:#DDD6C8; --charcoal:#22262B; --charcoal-soft:#54544d;
          --brass:#A6763E; --brass-dk:#7E5A2E; --brass-tint:#F1E6D5;
          --sage:#5B6B57; --white:#FFFFFF;
        }
        *{box-sizing:border-box;}
        body{margin:0;}
        h1,h2,h3,h4{font-family:'Fraunces',serif; margin:0; letter-spacing:-0.01em;}
        p{margin:0;}
        button{font-family:inherit; cursor:pointer;}
        input,select,textarea{font-family:'Inter',sans-serif;}
        a{color:inherit; text-decoration:none;}
        ::selection{background:var(--brass); color:#fff;}
        .mono{font-family:'JetBrains Mono',monospace;}
        .container{max-width:1240px; margin:0 auto; padding:0 28px;}
        @media(max-width:640px){.container{padding:0 18px;}}
        .btn{display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:2px; font-weight:600; font-size:14.5px; letter-spacing:0.01em; border:1px solid transparent; transition:transform .18s ease, background .18s ease, color .18s ease, border-color .18s ease;}
        .btn:active{transform:scale(0.98);}
        .btn-brass{background:var(--brass); color:#fff;}
        .btn-brass:hover{background:var(--brass-dk);}
        .btn-ink{background:var(--ink); color:#fff;}
        .btn-ink:hover{background:var(--ink-soft);}
        .btn-outline{background:transparent; border-color:currentColor;}
        .btn-outline-light{border-color:rgba(255,255,255,0.55); color:#fff;}
        .btn-outline-light:hover{background:rgba(255,255,255,0.12);}
        .btn-outline-dark{border-color:var(--ink); color:var(--ink);}
        .btn-outline-dark:hover{background:var(--ink); color:#fff;}
        .card{background:#fff; border:1px solid var(--line);}
        .fade-up{animation:fadeUp .6s ease both;}
        @keyframes fadeUp{from{opacity:0; transform:translateY(14px);} to{opacity:1; transform:translateY(0);}}
        @keyframes marquee{from{transform:translateX(0);} to{transform:translateX(-50%);}}
        .eyebrow{font-family:'JetBrains Mono',monospace; text-transform:uppercase; letter-spacing:0.14em; font-size:11.5px; color:var(--brass); font-weight:600;}
        .scroll-x::-webkit-scrollbar{display:none;}
        @media (prefers-reduced-motion: reduce){
          *{animation-duration:0.001ms !important; transition-duration:0.001ms !important;}
        }
      `}</style>

      <Header page={page} navigate={navigate} favCount={favorites.size} mobileNavOpen={mobileNavOpen} setMobileNavOpen={setMobileNavOpen} />

      {page === "home" && (
        <HomePage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} showToast={showToast} />
      )}
      {page === "search" && (
        <SearchPage navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} initialIntent={searchIntent} />
      )}
      {page === "property" && (
        <PropertyPage property={activeProperty} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} showToast={showToast} />
      )}
      {page === "about" && <AboutPage navigate={navigate} />}
      {page === "contact" && <ContactPage showToast={showToast} />}
      {page === "list-property" && <ListPropertyPage showToast={showToast} />}
      {page === "agents" && <AgentsPage navigate={navigate} showToast={showToast} />}

      <Footer navigate={navigate} showToast={showToast} />

      {toast && <Toast toast={toast} />}
    </div>
  );
}

/* =================================================================
   TOAST
================================================================= */
function Toast({ toast }) {
  return (
    <div style={{
      position: "fixed", bottom: 26, left: "50%", transform: "translateX(-50%)",
      background: toast.tone === "error" ? "#3B2323" : "var(--ink)", color: "#fff",
      padding: "13px 22px", borderRadius: 3, fontSize: 14, fontWeight: 500,
      display: "flex", alignItems: "center", gap: 10, zIndex: 200, boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
      animation: "fadeUp .35s ease"
    }}>
      <Check size={16} color={toast.tone === "error" ? "#E39B9B" : "#C9A876"} />
      {toast.message}
    </div>
  );
}

/* =================================================================
   HEADER
================================================================= */
function Header({ page, navigate, favCount, mobileNavOpen, setMobileNavOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", key: "home" },
    { label: "Buy", key: "search", intent: { listingType: "Buy" } },
    { label: "Rent", key: "search", intent: { listingType: "Rent" } },
    { label: "Commercial", key: "search", intent: { listingType: "Commercial" } },
    { label: "Agents", key: "agents" },
    { label: "About", key: "about" },
    { label: "Contact", key: "contact" }
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(246,244,239,0.94)" : "var(--stone)",
      backdropFilter: "blur(8px)", borderBottom: "1px solid var(--line)", transition: "background .2s ease"
    }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
        <button onClick={() => navigate("home")} style={{ background: "none", border: "none", padding: 0, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 34, height: 34, border: "1.5px solid var(--ink)", display: "grid", placeItems: "center", fontFamily: "Fraunces,serif", fontWeight: 600, fontSize: 15, color: "var(--ink)" }}>N</span>
          <span style={{ fontFamily: "Fraunces,serif", fontWeight: 600, fontSize: 19, letterSpacing: "0.01em", color: "var(--ink)" }}>NESTORA <span style={{ color: "var(--brass)" }}>REALTY</span></span>
        </button>

        <nav style={{ display: "flex", gap: 34 }} className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.key, item.intent ? { intent: item.intent } : {})}
              style={{
                background: "none", border: "none", fontSize: 14.5, fontWeight: 500,
                color: page === item.key ? "var(--ink)" : "var(--charcoal-soft)",
                borderBottom: page === item.key ? "2px solid var(--brass)" : "2px solid transparent",
                paddingBottom: 4, display: "none"
              }}
              className="nav-link"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <button onClick={() => navigate("home")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: "var(--charcoal)" }} className="hide-mobile">
            <Heart size={17} /> Saved{favCount > 0 ? ` (${favCount})` : ""}
          </button>
          <button onClick={() => navigate("list-property")} className="btn btn-outline-dark hide-mobile" style={{ padding: "10px 18px" }}>List Property</button>
          <button onClick={() => navigate("contact")} className="btn btn-ink hide-mobile" style={{ padding: "10px 20px" }}>Sign In</button>
          <button onClick={() => setMobileNavOpen(!mobileNavOpen)} className="show-mobile" style={{ background: "none", border: "none" }}>
            {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <style>{`
        .nav-link{display:none;}
        @media(min-width:960px){ .nav-link{display:inline-flex !important;} .show-mobile{display:none;} }
        @media(max-width:959px){ .hide-mobile{display:none !important;} }
        @media(min-width:960px){ .show-mobile{display:none;} }
      `}</style>

      {mobileNavOpen && (
        <div style={{ borderTop: "1px solid var(--line)", background: "var(--stone)", padding: "10px 18px 22px" }}>
          {navItems.map((item) => (
            <button key={item.label} onClick={() => navigate(item.key, item.intent ? { intent: item.intent } : {})}
              style={{ display: "block", width: "100%", textAlign: "left", padding: "13px 6px", background: "none", border: "none", borderBottom: "1px solid var(--line)", fontSize: 15.5, fontWeight: 500, color: "var(--ink)" }}>
              {item.label}
            </button>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={() => navigate("list-property")} className="btn btn-outline-dark" style={{ flex: 1, justifyContent: "center" }}>List Property</button>
            <button onClick={() => navigate("contact")} className="btn btn-ink" style={{ flex: 1, justifyContent: "center" }}>Sign In</button>
          </div>
        </div>
      )}
    </header>
  );
}

/* =================================================================
   SHARED: PROPERTY CARD
================================================================= */
function PropertyCard({ p, navigate, isFav, onToggleFav, layout = "grid" }) {
  return (
    <div className="card fade-up" style={{
      display: layout === "list" ? "flex" : "block", overflow: "hidden",
      transition: "box-shadow .25s ease, transform .25s ease"
    }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 18px 34px rgba(20,33,61,0.10)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ position: "relative", width: layout === "list" ? 260 : "100%", flexShrink: 0, overflow: "hidden" }}>
        <img src={p.img} alt={p.name} style={{ width: "100%", height: layout === "list" ? "100%" : 230, objectFit: "cover", display: "block", transition: "transform .5s ease" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        <span className="mono" style={{ position: "absolute", top: 12, left: 12, background: "var(--ink)", color: "#fff", fontSize: 11, padding: "5px 10px", letterSpacing: "0.03em" }}>{p.listingType.toUpperCase()}</span>
        <button onClick={() => onToggleFav(p.id)} aria-label="Save property" style={{
          position: "absolute", top: 10, right: 10, width: 34, height: 34, borderRadius: "50%",
          background: "rgba(255,255,255,0.92)", border: "none", display: "grid", placeItems: "center"
        }}>
          <Heart size={16} fill={isFav ? "#A6763E" : "none"} color={isFav ? "#A6763E" : "#22262B"} />
        </button>
      </div>
      <div style={{ padding: 20, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <span className="eyebrow">{p.type}</span>
          <span className="mono" style={{ fontWeight: 600, fontSize: 16, color: "var(--brass-dk)" }}>{p.priceLabel}</span>
        </div>
        <h4 style={{ fontSize: 19, fontWeight: 500, marginBottom: 6 }}>{p.name}</h4>
        <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--charcoal-soft)", fontSize: 13.5, marginBottom: 14 }}>
          <MapPin size={14} /> {p.location}
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 13.5, color: "var(--charcoal-soft)", marginBottom: 16, flexWrap: "wrap" }}>
          {p.beds > 0 && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Bed size={15} /> {p.beds} Beds</span>}
          {p.baths > 0 && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Bath size={15} /> {p.baths} Baths</span>}
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Maximize2 size={15} /> {p.area} sq.ft</span>
        </div>
        <button onClick={() => navigate("property", { id: p.id })} className="btn btn-outline-dark" style={{ width: "100%", justifyContent: "center", fontSize: 13.5, padding: "11px 20px" }}>
          View Details <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}

/* =================================================================
   HOME PAGE
================================================================= */
function HomePage({ navigate, favorites, toggleFavorite, showToast }) {
  const featured = PROPERTIES.filter((p) => p.featured);

  return (
    <main>
      <Hero navigate={navigate} />
      <MarketPulse />
      <FeaturedProperties featured={featured} navigate={navigate} favorites={favorites} toggleFavorite={toggleFavorite} />
      <Categories navigate={navigate} />
      <WhyChooseUs />
      <HowItWorks />
      <AIAssistant />
      <EMICalculator />
      <AgentsSection navigate={navigate} />
      <Testimonials />
      <ClosingCTA navigate={navigate} />
    </main>
  );
}

function Hero({ navigate }) {
  const [tab, setTab] = useState("Buy");
  const [loc, setLoc] = useState("Noida");
  const [type, setType] = useState("Apartment");
  const [price, setPrice] = useState("Any Budget");
  const [beds, setBeds] = useState("Any");

  const runSearch = () => {
    navigate("search", { intent: { listingType: tab, city: loc, type, beds } });
  };

  return (
    <section style={{ position: "relative", minHeight: 640, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop" alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,33,61,0.55) 0%, rgba(20,33,61,0.72) 65%, rgba(20,33,61,0.85) 100%)" }} />
      <div className="container fade-up" style={{ position: "relative", zIndex: 2, padding: "150px 28px 40px", width: "100%" }}>
        <span className="eyebrow" style={{ color: "#D9BE93" }}>Luxury Properties · Trusted Guidance · Better Living</span>
        <h1 style={{ color: "#fff", fontSize: "clamp(34px,5.5vw,60px)", fontWeight: 500, lineHeight: 1.08, margin: "16px 0 18px", maxWidth: 780 }}>
          Find a Place You'll Love to Call Home.
        </h1>
        <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 17.5, maxWidth: 560, marginBottom: 34, lineHeight: 1.6 }}>
          Discover premium homes, apartments, villas and investment properties in the locations that matter most.
        </p>
        <div style={{ display: "flex", gap: 14, marginBottom: 46, flexWrap: "wrap" }}>
          <button onClick={() => navigate("search")} className="btn btn-brass">Explore Properties <ChevronRight size={16} /></button>
          <button onClick={() => navigate("list-property")} className="btn btn-outline-light">List Your Property</button>
        </div>

        {/* Search box */}
        <div style={{ background: "#fff", padding: "22px 22px 22px", maxWidth: 940, boxShadow: "0 30px 60px rgba(0,0,0,0.25)" }}>
          <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
            {["Buy", "Rent", "Commercial"].map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{
                background: "none", border: "none", padding: "6px 4px", marginRight: 22, fontSize: 14.5, fontWeight: 600,
                color: tab === t ? "var(--ink)" : "var(--charcoal-soft)", borderBottom: tab === t ? "2px solid var(--brass)" : "2px solid transparent"
              }}>{t}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12 }}>
            <FieldSelect label="Location" value={loc} onChange={setLoc} options={LOCATIONS} icon={MapPin} />
            <FieldSelect label="Property Type" value={type} onChange={setType} options={PROPERTY_TYPES} icon={Building2} />
            <FieldSelect label="Price Range" value={price} onChange={setPrice} options={["Any Budget", "Under ₹50 Lakh", "₹50 Lakh – ₹1 Cr", "₹1 Cr – ₂ Cr", "Above ₹2 Cr"]} icon={Calculator} />
            <FieldSelect label="Bedrooms" value={beds} onChange={setBeds} options={["Any", "1 BHK", "2 BHK", "3 BHK", "4+ BHK"]} icon={Bed} />
            <button onClick={runSearch} className="btn btn-ink" style={{ justifyContent: "center", height: "100%" }}>
              <Search size={16} /> Search Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldSelect({ label, value, onChange, options, icon: Icon }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--charcoal-soft)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 5, fontWeight: 600 }}>
        <Icon size={12} /> {label}
      </span>
      <select value={value} onChange={(e) => onChange(e.target.value)} style={{
        width: "100%", border: "1px solid var(--line)", background: "var(--stone)", padding: "11px 8px", fontSize: 14, color: "var(--ink)"
      }}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function MarketPulse() {
  const items = [...PROPERTIES, ...PROPERTIES];
  return (
    <div style={{ background: "var(--ink)", overflow: "hidden", padding: "13px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ display: "flex", width: "max-content", animation: "marquee 38s linear infinite" }}>
        {items.map((p, i) => (
          <span key={i} className="mono" style={{ color: "rgba(255,255,255,0.75)", fontSize: 12.5, padding: "0 26px", borderRight: "1px solid rgba(255,255,255,0.15)", whiteSpace: "nowrap" }}>
            {p.id} <span style={{ color: "#D9BE93" }}>{p.priceLabel}</span> — {p.city} · {p.listingType.toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub, center }) {
  return (
    <div style={{ marginBottom: 44, textAlign: center ? "center" : "left", maxWidth: center ? 640 : 620, marginLeft: center ? "auto" : 0, marginRight: center ? "auto" : 0 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 style={{ fontSize: "clamp(26px,3.4vw,38px)", fontWeight: 500, margin: "10px 0 12px", color: "var(--ink)" }}>{title}</h2>
      {sub && <p style={{ color: "var(--charcoal-soft)", fontSize: 15.5, lineHeight: 1.65 }}>{sub}</p>}
    </div>
  );
}

function FeaturedProperties({ featured, navigate, favorites, toggleFavorite }) {
  return (
    <section style={{ padding: "84px 0" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <SectionHeading eyebrow="Handpicked" title="Featured Properties" sub="A curated shortlist of the homes our consultants are most excited about this month." />
          <button onClick={() => navigate("search")} className="btn btn-outline-dark" style={{ marginBottom: 44 }}>View All Properties <ChevronRight size={15} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 26 }}>
          {featured.map((p) => (
            <PropertyCard key={p.id} p={p} navigate={navigate} isFav={favorites.has(p.id)} onToggleFav={toggleFavorite} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories({ navigate }) {
  return (
    <section style={{ padding: "84px 0", background: "var(--stone-2)" }}>
      <div className="container">
        <SectionHeading eyebrow="Browse by Type" title="Find Properties By Category" sub="Whether you're buying your first apartment or investing in commercial space, start with the category that fits." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 22 }}>
          {CATEGORIES.map((c) => (
            <button key={c.name} onClick={() => navigate("search", { intent: { type: c.name } })} style={{
              position: "relative", height: 220, border: "none", padding: 0, overflow: "hidden", textAlign: "left", background: "none"
            }}
              onMouseEnter={(e) => e.currentTarget.querySelector("img").style.transform = "scale(1.08)"}
              onMouseLeave={(e) => e.currentTarget.querySelector("img").style.transform = "scale(1)"}
            >
              <img src={c.img} alt={c.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s ease" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,33,61,0.05) 30%, rgba(20,33,61,0.82) 100%)" }} />
              <div style={{ position: "absolute", left: 20, bottom: 18, color: "#fff" }}>
                <c.icon size={20} color="#D9BE93" style={{ marginBottom: 8 }} />
                <div style={{ fontFamily: "Fraunces,serif", fontSize: 19, fontWeight: 500 }}>{c.name}</div>
                <div className="mono" style={{ fontSize: 12, opacity: 0.8, marginTop: 3 }}>{c.count} Listings</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const stats = [
    { icon: Award, num: "10+", label: "Years Experience", desc: "A decade of closed deals across the NCR region." },
    { icon: Building2, num: "500+", label: "Properties", desc: "Verified listings across residential and commercial." },
    { icon: Users, num: "1,200+", label: "Happy Clients", desc: "Buyers, sellers and tenants we've guided home." },
    { icon: MapPinned, num: "50+", label: "Locations", desc: "From established sectors to emerging corridors." }
  ];
  return (
    <section style={{ padding: "84px 0" }}>
      <div className="container">
        <SectionHeading eyebrow="Why Nestora" title="Guidance You Can Actually Trust" center sub="Every listing on Nestora is verified by our team before it goes live — no surprises at the site visit." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
          {stats.map((s) => (
            <div key={s.label} className="card" style={{ padding: "30px 24px", textAlign: "center" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--brass-tint)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
                <s.icon size={22} color="var(--brass-dk)" />
              </div>
              <div className="mono" style={{ fontSize: 28, fontWeight: 600, color: "var(--ink)" }}>{s.num}</div>
              <div style={{ fontWeight: 600, fontSize: 15, margin: "6px 0 8px" }}>{s.label}</div>
              <p style={{ fontSize: 13.5, color: "var(--charcoal-soft)", lineHeight: 1.55 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Search", desc: "Explore properties matching your requirements, filtered by budget, location and type." },
    { n: "02", title: "Visit", desc: "Schedule a property visit with our expert agents at a time that works for you." },
    { n: "03", title: "Move In", desc: "Complete the paperwork with our support and move into your new property." }
  ];
  return (
    <section style={{ padding: "84px 0", background: "var(--ink)" }}>
      <div className="container">
        <SectionHeading eyebrow="Process" title="How It Works" center sub="" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 30, marginTop: -20 }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{ position: "relative", padding: "0 10px", borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.14)" : "none" }}>
              <div className="mono" style={{ fontSize: 15, color: "#D9BE93", marginBottom: 14, paddingLeft: i > 0 ? 20 : 0 }}>{s.n}</div>
              <h3 style={{ color: "#fff", fontSize: 22, fontWeight: 500, marginBottom: 10, paddingLeft: i > 0 ? 20 : 0 }}>{s.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.68)", fontSize: 14.5, lineHeight: 1.65, paddingLeft: i > 0 ? 20 : 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- AI ASSISTANT */
function AIAssistant() {
  const suggestions = [
    "I need a 3 BHK under ₹1 crore in Noida.",
    "Show me properties near schools.",
    "I'm looking for an investment property."
  ];
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hi, I'm Nestora AI. Tell me your budget, location or the number of bedrooms you need, and I'll shortlist real listings for you." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const respond = (text) => {
    const lower = text.toLowerCase();
    let matches = PROPERTIES;

    const bedMatch = lower.match(/(\d)\s*bhk|(\d)\s*bed/);
    const beds = bedMatch ? parseInt(bedMatch[1] || bedMatch[2], 10) : null;
    if (beds) matches = matches.filter((p) => p.beds === beds);

    const crMatch = lower.match(/(\d+(\.\d+)?)\s*cr/);
    const lakhMatch = lower.match(/(\d+(\.\d+)?)\s*lakh/);
    if (crMatch) matches = matches.filter((p) => p.price <= parseFloat(crMatch[1]) * 10000000);
    if (lakhMatch) matches = matches.filter((p) => p.price <= parseFloat(lakhMatch[1]) * 100000);

    LOCATIONS.forEach((loc) => { if (lower.includes(loc.toLowerCase())) matches = matches.filter((p) => p.city === loc); });

    if (lower.includes("school") || lower.includes("family")) {
      matches = matches.filter((p) => p.type !== "Commercial" && p.type !== "Plot");
    }
    if (lower.includes("invest")) {
      matches = matches.filter((p) => p.type === "Plot" || p.type === "Commercial" || p.listingType === "Rent");
      if (matches.length === 0) matches = PROPERTIES.filter((p) => p.type === "Plot" || p.type === "Commercial");
    }
    if (lower.includes("rent")) matches = matches.filter((p) => p.listingType === "Rent");

    if (matches.length === 0) matches = PROPERTIES.slice(0, 3);
    return matches.slice(0, 3);
  };

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value) return;
    setMessages((m) => [...m, { from: "user", text: value }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const results = respond(value);
      setMessages((m) => [...m, { from: "ai", text: "Here's what matches best:", results }]);
      setTyping(false);
    }, 900);
  };

  return (
    <section style={{ padding: "84px 0", background: "var(--stone-2)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40, alignItems: "center" }}>
          <SectionHeading eyebrow="Demo Feature" title="Meet Nestora AI" sub="Describe what you're looking for in plain language — budget, bedrooms, location or purpose — and get real listings back instantly. This is a live product demo running on mock data." />
        </div>
        <div className="card" style={{ maxWidth: 720, margin: "0 auto", overflow: "hidden" }}>
          <div style={{ background: "var(--ink)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--brass)", display: "grid", placeItems: "center" }}><Bot size={17} color="#fff" /></div>
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 14.5 }}>NESTORA AI</div>
              <div style={{ color: "#8FE3A6", fontSize: 11.5, display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#8FE3A6" }} /> Online · Demo Mode
              </div>
            </div>
          </div>
          <div style={{ padding: 20, maxHeight: 380, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === "ai" ? "flex-start" : "flex-end", maxWidth: "85%" }}>
                <div style={{
                  background: m.from === "ai" ? "var(--stone)" : "var(--brass)", color: m.from === "ai" ? "var(--charcoal)" : "#fff",
                  padding: "11px 15px", borderRadius: 3, fontSize: 14, lineHeight: 1.5
                }}>{m.text}</div>
                {m.results && (
                  <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                    {m.results.map((p) => (
                      <div key={p.id} style={{ display: "flex", gap: 10, alignItems: "center", border: "1px solid var(--line)", background: "#fff", padding: 8 }}>
                        <img src={p.img} alt={p.name} style={{ width: 52, height: 52, objectFit: "cover" }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: "var(--charcoal-soft)" }}>{p.location}</div>
                        </div>
                        <div className="mono" style={{ fontSize: 12.5, color: "var(--brass-dk)", fontWeight: 600 }}>{p.priceLabel}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && <div style={{ fontSize: 13, color: "var(--charcoal-soft)", fontStyle: "italic" }}>Nestora AI is typing…</div>}
            <div ref={endRef} />
          </div>
          <div style={{ padding: "12px 16px", borderTop: "1px solid var(--line)" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} style={{ fontSize: 12, padding: "6px 10px", border: "1px solid var(--line)", background: "#fff" }}>{s}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about a property…" style={{ flex: 1, padding: "11px 13px", border: "1px solid var(--line)", fontSize: 14 }} />
              <button onClick={() => send()} className="btn btn-ink" style={{ padding: "11px 16px" }}><Send size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- EMI CALCULATOR */
function EMICalculator() {
  const [priceLakh, setPriceLakh] = useState(85);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const { emi, totalInterest, totalPayable, loanAmount } = useMemo(() => {
    const price = priceLakh * 100000;
    const down = price * (downPct / 100);
    const principal = price - down;
    const r = rate / 12 / 100;
    const n = years * 12;
    const emiVal = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPay = emiVal * n;
    return { emi: emiVal, totalInterest: totalPay - principal, totalPayable: totalPay, loanAmount: principal };
  }, [priceLakh, downPct, rate, years]);

  return (
    <section style={{ padding: "84px 0" }}>
      <div className="container">
        <SectionHeading eyebrow="Plan Your Purchase" title="Mortgage / EMI Calculator" sub="Estimate your monthly payment before you fall in love with a property." />
        <div className="card" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", overflow: "hidden" }}>
          <div style={{ padding: 34, display: "flex", flexDirection: "column", gap: 24 }}>
            <SliderField label="Property Price" value={priceLakh} onChange={setPriceLakh} min={10} max={500} step={5} display={`₹${priceLakh} Lakh`} />
            <SliderField label="Down Payment" value={downPct} onChange={setDownPct} min={0} max={80} step={5} display={`${downPct}%`} />
            <SliderField label="Interest Rate" value={rate} onChange={setRate} min={6} max={14} step={0.1} display={`${rate.toFixed(1)}%`} />
            <SliderField label="Loan Tenure" value={years} onChange={setYears} min={1} max={30} step={1} display={`${years} yrs`} />
          </div>
          <div style={{ background: "var(--ink)", padding: 34, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22 }}>
            <div>
              <div className="eyebrow" style={{ color: "#D9BE93" }}>Estimated EMI</div>
              <div className="mono" style={{ fontSize: 34, fontWeight: 600, marginTop: 6 }}>{fmtINR(emi)}<span style={{ fontSize: 15, opacity: 0.6 }}>/mo</span></div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              <Row label="Loan Amount" value={fmtINR(loanAmount)} />
              <Row label="Total Interest" value={fmtINR(totalInterest)} />
              <Row label="Total Amount Payable" value={fmtINR(totalPayable)} strong />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Row({ label, value, strong }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
      <span style={{ opacity: 0.7 }}>{label}</span>
      <span className="mono" style={{ fontWeight: strong ? 700 : 500 }}>{value}</span>
    </div>
  );
}
function SliderField({ label, value, onChange, min, max, step, display }) {
  return (
    <label style={{ display: "block" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13.5, fontWeight: 600 }}>
        <span>{label}</span><span className="mono" style={{ color: "var(--brass-dk)" }}>{display}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: "#A6763E" }} />
    </label>
  );
}

function AgentsSection({ navigate }) {
  return (
    <section style={{ padding: "84px 0", background: "var(--stone-2)" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <SectionHeading eyebrow="Our People" title="Meet Our Experts" sub="Local specialists who know their micro-markets street by street." />
          <button onClick={() => navigate("agents")} className="btn btn-outline-dark" style={{ marginBottom: 44 }}>View All Agents <ChevronRight size={15} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {AGENTS.map((a) => <AgentCard key={a.name} a={a} />)}
        </div>
      </div>
    </section>
  );
}
function AgentCard({ a }) {
  return (
    <div className="card" style={{ padding: 26, textAlign: "center" }}>
      <img src={a.photo} alt={a.name} style={{ width: 84, height: 84, borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px" }} />
      <h4 style={{ fontSize: 18, fontWeight: 500 }}>{a.name}</h4>
      <div style={{ color: "var(--brass-dk)", fontSize: 13, fontWeight: 600, margin: "4px 0 12px" }}>{a.role}</div>
      <p style={{ fontSize: 13, color: "var(--charcoal-soft)", marginBottom: 6 }}>{a.areas}</p>
      <p className="mono" style={{ fontSize: 12, color: "var(--charcoal-soft)", marginBottom: 18 }}>{a.listed} Properties Listed</p>
      <a href={`tel:${a.phone.replace(/\s/g, "")}`} className="btn btn-outline-dark" style={{ width: "100%", justifyContent: "center" }}>
        <Phone size={14} /> Contact
      </a>
    </div>
  );
}

function Testimonials() {
  return (
    <section style={{ padding: "84px 0" }}>
      <div className="container">
        <SectionHeading eyebrow="Client Stories" title="What Our Clients Say" center />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 22 }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card" style={{ padding: 26 }}>
              <Quote size={22} color="var(--brass)" style={{ marginBottom: 12 }} />
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--charcoal)", marginBottom: 20 }}>{t.text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={t.photo} alt={t.name} style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--charcoal-soft)" }}>{t.role}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 2, marginTop: 12 }}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill={i < t.rating ? "#A6763E" : "none"} color="#A6763E" />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCTA({ navigate }) {
  return (
    <section style={{ padding: "90px 0", background: "var(--ink)", textAlign: "center" }}>
      <div className="container">
        <h2 style={{ color: "#fff", fontSize: "clamp(26px,3.6vw,40px)", fontWeight: 500, marginBottom: 16 }}>Ready to find your next address?</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 30, fontSize: 15.5 }}>Talk to a Nestora consultant today — no obligation, no pressure.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <button onClick={() => navigate("search")} className="btn btn-brass">Explore Properties</button>
          <button onClick={() => navigate("contact")} className="btn btn-outline-light">Talk to an Agent</button>
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   SEARCH PAGE
================================================================= */
function SearchPage({ navigate, favorites, toggleFavorite, initialIntent }) {
  const [filters, setFilters] = useState({
    location: "All Locations", listingType: "All", type: "All Types",
    minPrice: "", maxPrice: "", beds: "Any", baths: "Any",
    furnished: "Any", status: "Any", amenities: []
  });
  const [layout, setLayout] = useState("grid");
  const [sort, setSort] = useState("relevance");
  const [page, setPageNum] = useState(1);
  const perPage = 6;

  useEffect(() => {
    if (initialIntent) {
      setFilters((f) => ({
        ...f,
        listingType: initialIntent.listingType || f.listingType,
        location: initialIntent.city || f.location,
        type: initialIntent.type || f.type,
        beds: initialIntent.beds && initialIntent.beds !== "Any" ? initialIntent.beds.replace(" BHK", "") : f.beds
      }));
    }
    // eslint-disable-next-line
  }, []);

  const results = useMemo(() => {
    let r = PROPERTIES.slice();
    if (filters.location !== "All Locations") r = r.filter((p) => p.city === filters.location);
    if (filters.listingType !== "All") r = r.filter((p) => p.listingType === filters.listingType);
    if (filters.type !== "All Types") r = r.filter((p) => p.type === filters.type);
    if (filters.minPrice) r = r.filter((p) => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) r = r.filter((p) => p.price <= Number(filters.maxPrice));
    if (filters.beds !== "Any") r = r.filter((p) => (filters.beds === "4+" ? p.beds >= 4 : p.beds === Number(filters.beds)));
    if (filters.baths !== "Any") r = r.filter((p) => p.baths >= Number(filters.baths));
    if (filters.furnished !== "Any") r = r.filter((p) => p.furnished === filters.furnished);
    if (filters.status !== "Any") r = r.filter((p) => p.status === filters.status);
    if (sort === "price-asc") r.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r.sort((a, b) => b.price - a.price);
    if (sort === "newest") r.sort((a, b) => b.year - a.year);
    return r;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(results.length / perPage));
  const pageResults = results.slice((page - 1) * perPage, page * perPage);

  const update = (key, val) => { setFilters((f) => ({ ...f, [key]: val })); setPageNum(1); };
  const reset = () => setFilters({ location: "All Locations", listingType: "All", type: "All Types", minPrice: "", maxPrice: "", beds: "Any", baths: "Any", furnished: "Any", status: "Any", amenities: [] });

  return (
    <main style={{ padding: "44px 0 90px" }}>
      <div className="container">
        <div style={{ marginBottom: 30 }}>
          <span className="eyebrow">Property Search</span>
          <h1 style={{ fontSize: "clamp(26px,3.4vw,34px)", fontWeight: 500, margin: "8px 0" }}>Find Your Next Property</h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 32 }} className="search-layout">
          <aside className="card" style={{ padding: 24, alignSelf: "start", position: "sticky", top: 96 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 600, fontSize: 14 }}><SlidersHorizontal size={16} /> Filters</span>
              <button onClick={reset} style={{ background: "none", border: "none", fontSize: 12.5, color: "var(--brass-dk)", fontWeight: 600 }}>Reset</button>
            </div>
            <FilterSelect label="Location" value={filters.location} onChange={(v) => update("location", v)} options={["All Locations", ...LOCATIONS]} />
            <FilterSelect label="Buy / Rent" value={filters.listingType} onChange={(v) => update("listingType", v)} options={["All", "Buy", "Rent", "Commercial"]} />
            <FilterSelect label="Property Type" value={filters.type} onChange={(v) => update("type", v)} options={["All Types", ...PROPERTY_TYPES]} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              <FilterNumber label="Min Price" value={filters.minPrice} onChange={(v) => update("minPrice", v)} />
              <FilterNumber label="Max Price" value={filters.maxPrice} onChange={(v) => update("maxPrice", v)} />
            </div>
            <FilterSelect label="Bedrooms" value={filters.beds} onChange={(v) => update("beds", v)} options={["Any", "1", "2", "3", "4+"]} />
            <FilterSelect label="Bathrooms" value={filters.baths} onChange={(v) => update("baths", v)} options={["Any", "1", "2", "3", "4"]} />
            <FilterSelect label="Furnished Status" value={filters.furnished} onChange={(v) => update("furnished", v)} options={["Any", "Fully Furnished", "Semi-Furnished", "Unfurnished", "Bare Shell"]} />
            <FilterSelect label="Property Status" value={filters.status} onChange={(v) => update("status", v)} options={["Any", "Ready to Move", "Under Construction", "Ready to Register"]} />
            <div style={{ marginTop: 6 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--charcoal-soft)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>Popular Amenities</div>
              {["Gym", "Pool", "24x7 Security", "Power Backup", "Clubhouse"].map((am) => (
                <label key={am} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, marginBottom: 8, color: "var(--charcoal)" }}>
                  <input type="checkbox" checked={filters.amenities.includes(am)} onChange={() => {
                    setFilters((f) => ({ ...f, amenities: f.amenities.includes(am) ? f.amenities.filter((x) => x !== am) : [...f.amenities, am] }));
                  }} /> {am}
                </label>
              ))}
            </div>
          </aside>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, flexWrap: "wrap", gap: 12 }}>
              <span style={{ fontSize: 14, color: "var(--charcoal-soft)" }}>{results.length} properties found</span>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: "1px solid var(--line)", padding: "9px 10px", fontSize: 13.5, background: "#fff" }}>
                  <option value="relevance">Sort: Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
                <div style={{ display: "flex", border: "1px solid var(--line)" }}>
                  <button onClick={() => setLayout("grid")} style={{ background: layout === "grid" ? "var(--ink)" : "#fff", color: layout === "grid" ? "#fff" : "var(--ink)", border: "none", padding: "9px 11px" }}><LayoutGrid size={15} /></button>
                  <button onClick={() => setLayout("list")} style={{ background: layout === "list" ? "var(--ink)" : "#fff", color: layout === "list" ? "#fff" : "var(--ink)", border: "none", padding: "9px 11px" }}><ListIcon size={15} /></button>
                </div>
              </div>
            </div>

            {pageResults.length === 0 ? (
              <div className="card" style={{ padding: "60px 30px", textAlign: "center" }}>
                <Search size={30} color="var(--charcoal-soft)" style={{ marginBottom: 14 }} />
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>No properties match those filters</h3>
                <p style={{ color: "var(--charcoal-soft)", fontSize: 14, marginBottom: 20 }}>Try widening your price range or clearing a filter.</p>
                <button onClick={reset} className="btn btn-outline-dark" style={{ margin: "0 auto" }}>Reset Filters</button>
              </div>
            ) : (
              <div style={{ display: layout === "grid" ? "grid" : "flex", flexDirection: layout === "list" ? "column" : undefined, gridTemplateColumns: layout === "grid" ? "repeat(auto-fit,minmax(260px,1fr))" : undefined, gap: 22 }}>
                {pageResults.map((p) => <PropertyCard key={p.id} p={p} navigate={navigate} isFav={favorites.has(p.id)} onToggleFav={toggleFavorite} layout={layout} />)}
              </div>
            )}

            {results.length > 0 && (
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 40 }}>
                <button disabled={page === 1} onClick={() => setPageNum((p) => p - 1)} style={{ padding: "9px 12px", border: "1px solid var(--line)", background: "#fff", opacity: page === 1 ? 0.4 : 1 }}><ChevronLeft size={15} /></button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button key={i} onClick={() => setPageNum(i + 1)} style={{ padding: "9px 14px", border: "1px solid var(--line)", background: page === i + 1 ? "var(--ink)" : "#fff", color: page === i + 1 ? "#fff" : "var(--ink)" }}>{i + 1}</button>
                ))}
                <button disabled={page === totalPages} onClick={() => setPageNum((p) => p + 1)} style={{ padding: "9px 12px", border: "1px solid var(--line)", background: "#fff", opacity: page === totalPages ? 0.4 : 1 }}><ChevronRight size={15} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:860px){ .search-layout{ grid-template-columns: 1fr !important; } aside{ position:relative !important; top:0 !important; } }`}</style>
    </main>
  );
}
function FilterSelect({ label, value, onChange, options }) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: "var(--charcoal-soft)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>{label}</div>
      <select value={value} onChange={(e) => onChange(e.target.value)} style={{ width: "100%", border: "1px solid var(--line)", padding: "9px 8px", fontSize: 13.5, background: "#fff" }}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
function FilterNumber({ label, value, onChange }) {
  return (
    <label style={{ display: "block" }}>
      <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--charcoal-soft)", marginBottom: 6 }}>{label}</div>
      <input type="number" value={value} onChange={(e) => onChange(e.target.value)} placeholder="₹" style={{ width: "100%", border: "1px solid var(--line)", padding: "9px 8px", fontSize: 13.5 }} />
    </label>
  );
}

/* =================================================================
   PROPERTY DETAILS PAGE
================================================================= */
function PropertyPage({ property: p, navigate, favorites, toggleFavorite, showToast }) {
  const [activeImg, setActiveImg] = useState(0);
  const isFav = favorites.has(p.id);
  const similar = PROPERTIES.filter((x) => x.id !== p.id && x.type === p.type).slice(0, 3);

  useEffect(() => setActiveImg(0), [p.id]);

  return (
    <main style={{ padding: "36px 0 90px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--charcoal-soft)", marginBottom: 20 }}>
          <button onClick={() => navigate("home")} style={{ background: "none", border: "none", color: "inherit" }}>Home</button> /
          <button onClick={() => navigate("search")} style={{ background: "none", border: "none", color: "inherit" }}>Properties</button> /
          <span style={{ color: "var(--ink)" }}>{p.name}</span>
        </div>

        {/* Gallery */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 8, marginBottom: 26, height: 440 }} className="gallery-grid">
          <img src={p.gallery[activeImg]} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ display: "grid", gridTemplateRows: "repeat(3,1fr)", gap: 8 }}>
            {p.gallery.slice(0, 3).map((g, i) => (
              <button key={i} onClick={() => setActiveImg(i)} style={{ padding: 0, border: activeImg === i ? "2px solid var(--brass)" : "2px solid transparent", overflow: "hidden" }}>
                <img src={g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 40 }} className="prop-layout">
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14, marginBottom: 20 }}>
              <div>
                <span className="eyebrow">{p.type} · {p.status}</span>
                <h1 style={{ fontSize: "clamp(24px,3vw,32px)", fontWeight: 500, margin: "8px 0" }}>{p.name}</h1>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--charcoal-soft)", fontSize: 14 }}><MapPin size={15} /> {p.location} · <span className="mono">{p.id}</span></div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="mono" style={{ fontSize: 28, fontWeight: 600, color: "var(--brass-dk)" }}>{p.priceLabel}</div>
                <button onClick={() => toggleFavorite(p.id)} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", fontSize: 13, marginTop: 6, marginLeft: "auto" }}>
                  <Heart size={15} fill={isFav ? "#A6763E" : "none"} color="#A6763E" /> {isFav ? "Saved" : "Save Property"}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: 26, flexWrap: "wrap", padding: "18px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", marginBottom: 30 }}>
              {p.beds > 0 && <Spec icon={Bed} label={`${p.beds} Bedrooms`} />}
              {p.baths > 0 && <Spec icon={Bath} label={`${p.baths} Bathrooms`} />}
              <Spec icon={Maximize2} label={`${p.area} sq.ft`} />
              <Spec icon={Building2} label={p.furnished} />
            </div>

            <h3 style={{ fontSize: 19, marginBottom: 12 }}>Description</h3>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--charcoal)", marginBottom: 34 }}>{p.description}</p>

            <h3 style={{ fontSize: 19, marginBottom: 16 }}>Amenities</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 34 }}>
              {p.amenities.map((a) => (
                <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5 }}><Check size={14} color="var(--brass-dk)" /> {a}</div>
              ))}
            </div>

            <h3 style={{ fontSize: 19, marginBottom: 16 }}>Floor Plan</h3>
            <div className="card" style={{ padding: 24, marginBottom: 34, background: "var(--stone-2)" }}>
              <FloorPlanSVG beds={p.beds || 1} />
            </div>

            <h3 style={{ fontSize: 19, marginBottom: 16 }}>Location</h3>
            <div className="card" style={{ height: 260, position: "relative", overflow: "hidden", marginBottom: 34, background: "linear-gradient(135deg,#EDEAE2,#DDD6C8)" }}>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", flexDirection: "column" }}>
                <div style={{ textAlign: "center" }}>
                  <MapPin size={30} color="var(--brass-dk)" />
                  <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--charcoal-soft)" }}>Map preview — {p.location}</p>
                </div>
              </div>
            </div>

            <h3 style={{ fontSize: 19, marginBottom: 16 }}>Similar Properties</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
              {similar.map((s) => <PropertyCard key={s.id} p={s} navigate={navigate} isFav={favorites.has(s.id)} onToggleFav={toggleFavorite} />)}
            </div>
          </div>

          {/* Sticky enquiry panel */}
          <aside>
            <div className="card" style={{ padding: 26, position: "sticky", top: 96 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, paddingBottom: 18, borderBottom: "1px solid var(--line)" }}>
                <img src={AGENTS.find((a) => a.name === p.agent)?.photo} alt={p.agent} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{p.agent}</div>
                  <div style={{ fontSize: 12, color: "var(--charcoal-soft)" }}>Listing Agent</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                <button onClick={() => showToast(`Calling ${p.agent}…`)} className="btn btn-ink" style={{ justifyContent: "center" }}><Phone size={15} /> Call Agent</button>
                <button onClick={() => showToast("Opening WhatsApp chat…")} className="btn" style={{ justifyContent: "center", background: "#3FA65A", color: "#fff" }}><MessageCircle size={15} /> WhatsApp</button>
                <button onClick={() => showToast("Visit request sent — we'll confirm shortly.")} className="btn btn-outline-dark" style={{ justifyContent: "center" }}><Calendar size={15} /> Schedule a Visit</button>
              </div>
              <EnquiryForm propertyName={p.name} showToast={showToast} />
            </div>
          </aside>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){ .prop-layout{ grid-template-columns:1fr !important; } .gallery-grid{ grid-template-columns:1fr !important; height:auto !important;} .gallery-grid > div{ display:grid !important; grid-template-columns:repeat(3,1fr) !important; height:100px;} }
      `}</style>
    </main>
  );
}
function Spec({ icon: Icon, label }) {
  return <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 500 }}><Icon size={17} color="var(--brass-dk)" /> {label}</div>;
}
function FloorPlanSVG({ beds }) {
  const rooms = Math.min(beds, 4) || 1;
  return (
    <svg viewBox="0 0 400 220" width="100%" height="220">
      <rect x="4" y="4" width="392" height="212" fill="none" stroke="#7E5A2E" strokeWidth="2" />
      {Array.from({ length: rooms }).map((_, i) => (
        <rect key={i} x={4 + (i * 392) / rooms} y="4" width={392 / rooms} height="130" fill="none" stroke="#B7AF9F" strokeWidth="1.5" />
      ))}
      <rect x="4" y="134" width="392" height="82" fill="none" stroke="#B7AF9F" strokeWidth="1.5" />
      {Array.from({ length: rooms }).map((_, i) => (
        <text key={i} x={4 + (i * 392) / rooms + 392 / rooms / 2} y="72" fontSize="11" fill="#54544d" textAnchor="middle" fontFamily="Inter">Bedroom {i + 1}</text>
      ))}
      <text x="200" y="178" fontSize="11" fill="#54544d" textAnchor="middle" fontFamily="Inter">Living · Dining · Kitchen</text>
    </svg>
  );
}
function EnquiryForm({ propertyName, showToast }) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter your name";
    if (!/^\d{10}$/.test(form.phone.trim())) errs.phone = "Enter a valid 10-digit number";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    showToast(`Enquiry sent for ${propertyName}`);
    setForm({ name: "", phone: "", message: "" });
  };
  return (
    <form onSubmit={submit}>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Send Enquiry</div>
      <TextInput placeholder="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} error={errors.name} />
      <TextInput placeholder="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone} />
      <textarea placeholder="I'm interested in this property…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
        rows={3} style={{ width: "100%", border: "1px solid var(--line)", padding: "10px 12px", fontSize: 13.5, marginBottom: 14, resize: "vertical" }} />
      <button type="submit" className="btn btn-brass" style={{ width: "100%", justifyContent: "center" }}>Send Enquiry</button>
    </form>
  );
}
function TextInput({ placeholder, value, onChange, error, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", border: `1px solid ${error ? "#C0433B" : "var(--line)"}`, padding: "10px 12px", fontSize: 13.5 }} />
      {error && <div style={{ color: "#C0433B", fontSize: 12, marginTop: 4 }}>{error}</div>}
    </div>
  );
}

/* =================================================================
   AGENTS PAGE
================================================================= */
function AgentsPage({ navigate, showToast }) {
  return (
    <main style={{ padding: "60px 0 90px" }}>
      <div className="container">
        <SectionHeading eyebrow="Our Team" title="Meet Our Experts" center sub="Every Nestora consultant is trained on local pricing trends, paperwork and negotiation — so you're never guessing." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {AGENTS.map((a) => <AgentCard key={a.name} a={a} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <button onClick={() => navigate("contact")} className="btn btn-ink">Talk to Our Team</button>
        </div>
      </div>
    </main>
  );
}

/* =================================================================
   ABOUT PAGE
================================================================= */
function AboutPage({ navigate }) {
  return (
    <main>
      <section style={{ position: "relative", height: 380, display: "flex", alignItems: "center" }}>
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,33,61,0.72)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow" style={{ color: "#D9BE93" }}>About Nestora</span>
          <h1 style={{ color: "#fff", fontSize: "clamp(28px,4vw,44px)", fontWeight: 500, marginTop: 12, maxWidth: 620 }}>Built by people who still do site visits themselves.</h1>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }} id="about-grid">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 style={{ fontSize: 30, fontWeight: 500, margin: "10px 0 18px" }}>A decade of getting the details right</h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--charcoal-soft)", marginBottom: 16 }}>
              Nestora Realty started in 2014 with three agents and a shared belief: buying or renting a home shouldn't feel like a negotiation against your own broker. Today we work across five NCR corridors, but the approach hasn't changed — verify the listing, know the neighbourhood, and never oversell a property to close it faster.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--charcoal-soft)" }}>
              We built our AI assistant and EMI tools for the same reason we train our agents the way we do: to shorten the distance between "just looking" and "moved in".
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=900&auto=format&fit=crop" alt="Nestora office" style={{ width: "100%", height: 380, objectFit: "cover" }} />
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "var(--stone-2)" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          <ValueCard icon={ShieldCheck} title="Mission" text="Make property decisions transparent — every listing verified, every fee disclosed upfront." />
          <ValueCard icon={TrendingUp} title="Vision" text="Become the most trusted name in NCR real estate, one honest transaction at a time." />
          <ValueCard icon={Award} title="Values" text="Verification over volume, plain language over jargon, and long-term relationships over one-time deals." />
        </div>
      </section>

      <WhyChooseUs />
      <AgentsSection navigate={navigate} />
      <style>{`@media(max-width:800px){ #about-grid{ grid-template-columns:1fr !important; } }`}</style>
    </main>
  );
}
function ValueCard({ icon: Icon, title, text }) {
  return (
    <div className="card" style={{ padding: 28 }}>
      <Icon size={24} color="var(--brass-dk)" style={{ marginBottom: 14 }} />
      <h4 style={{ fontSize: 18, marginBottom: 8 }}>{title}</h4>
      <p style={{ fontSize: 14, color: "var(--charcoal-soft)", lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}

/* =================================================================
   CONTACT PAGE
================================================================= */
function ContactPage({ showToast }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", requirement: "Buy a Property", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!/^\d{10}$/.test(form.phone.trim())) errs.phone = "Enter a valid 10-digit number";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
    showToast("Your enquiry has been submitted");
  };

  return (
    <main style={{ padding: "60px 0 90px" }}>
      <div className="container">
        <SectionHeading eyebrow="Get In Touch" title="Contact Nestora Realty" sub="Have a question about a listing, or want a consultant to reach out? We usually respond within a few hours." />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40 }} id="contact-grid">
          <div className="card" style={{ padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 10px" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--brass-tint)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
                  <Check size={26} color="var(--brass-dk)" />
                </div>
                <h3 style={{ fontSize: 21, marginBottom: 8 }}>Enquiry received</h3>
                <p style={{ color: "var(--charcoal-soft)", fontSize: 14, marginBottom: 22 }}>A Nestora consultant will call you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn btn-outline-dark" style={{ margin: "0 auto" }}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <TextInput placeholder="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} error={errors.name} />
                  <TextInput placeholder="Email Address" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <TextInput placeholder="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone} />
                  <select value={form.requirement} onChange={(e) => setForm({ ...form, requirement: e.target.value })} style={{ height: 42, border: "1px solid var(--line)", padding: "0 12px", fontSize: 13.5, marginBottom: 14 }}>
                    {["Buy a Property", "Rent a Property", "Sell/List a Property", "Commercial Enquiry"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <textarea placeholder="Tell us what you're looking for…" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ width: "100%", border: "1px solid var(--line)", padding: "10px 12px", fontSize: 13.5, marginBottom: 18, resize: "vertical" }} />
                <button type="submit" className="btn btn-brass">Submit Enquiry <Send size={15} /></button>
              </form>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <ContactRow icon={Phone} label="Phone" value="+91 120 456 7890" />
            <ContactRow icon={Mail} label="Email" value="hello@nestorarealty.in" />
            <ContactRow icon={MapPin} label="Office" value="4th Floor, Vertex Tower, Sector 62, Noida, UP 201301" />
            <div className="card" style={{ height: 200, background: "linear-gradient(135deg,#EDEAE2,#DDD6C8)", display: "grid", placeItems: "center" }}>
              <div style={{ textAlign: "center" }}><MapPin size={26} color="var(--brass-dk)" /><p style={{ fontSize: 13, color: "var(--charcoal-soft)", marginTop: 8 }}>Google Maps preview</p></div>
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Opening WhatsApp…"); }} className="btn" style={{ justifyContent: "center", background: "#3FA65A", color: "#fff" }}>
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:800px){ #contact-grid{ grid-template-columns:1fr !important; } }`}</style>
    </main>
  );
}
function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="card" style={{ padding: 18, display: "flex", gap: 14, alignItems: "flex-start" }}>
      <Icon size={18} color="var(--brass-dk)" />
      <div>
        <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--charcoal-soft)", marginBottom: 3 }}>{label}</div>
        <div style={{ fontSize: 14.5, fontWeight: 500 }}>{value}</div>
      </div>
    </div>
  );
}

/* =================================================================
   LIST YOUR PROPERTY PAGE
================================================================= */
function ListPropertyPage({ showToast }) {
  const [form, setForm] = useState({ owner: "", phone: "", email: "", type: "Apartment", location: "", price: "", area: "", beds: "2", description: "" });
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.owner.trim()) errs.owner = "Enter owner name";
    if (!/^\d{10}$/.test(form.phone.trim())) errs.phone = "Enter a valid 10-digit number";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.location.trim()) errs.location = "Enter a location";
    if (!form.price) errs.price = "Enter an expected price";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
    showToast("Property submitted for review");
  };

  if (sent) {
    return (
      <main style={{ padding: "100px 0" }}>
        <div className="container" style={{ maxWidth: 520, textAlign: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--brass-tint)", display: "grid", placeItems: "center", margin: "0 auto 22px" }}>
            <Check size={28} color="var(--brass-dk)" />
          </div>
          <h1 style={{ fontSize: 26, marginBottom: 10 }}>Property submitted successfully</h1>
          <p style={{ color: "var(--charcoal-soft)", fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
            Thank you, {form.owner.split(" ")[0] || "there"}. Our listing team will verify the details and get back to you within 24–48 hours with next steps and a suggested listing price.
          </p>
          <button onClick={() => { setSent(false); setForm({ owner: "", phone: "", email: "", type: "Apartment", location: "", price: "", area: "", beds: "2", description: "" }); }} className="btn btn-outline-dark" style={{ margin: "0 auto" }}>
            List Another Property
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: "60px 0 90px" }}>
      <div className="container">
        <SectionHeading eyebrow="For Property Owners" title="List Your Property" sub="Fill in the details below — our team verifies every listing before it goes live, so serious buyers reach out with confidence." />
        <form onSubmit={submit} className="card" style={{ padding: 34, maxWidth: 780 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} id="list-grid">
            <TextInput placeholder="Owner Name" value={form.owner} onChange={(v) => setForm({ ...form, owner: v })} error={errors.owner} />
            <TextInput placeholder="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone} />
            <TextInput placeholder="Email Address" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} />
            <div>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={{ width: "100%", height: 42, border: "1px solid var(--line)", padding: "0 12px", fontSize: 13.5, marginBottom: 14 }}>
                {[...PROPERTY_TYPES, "Plot"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <TextInput placeholder="Location (e.g. Sector 62, Noida)" value={form.location} onChange={(v) => setForm({ ...form, location: v })} error={errors.location} />
            <TextInput placeholder="Expected Price (₹)" value={form.price} onChange={(v) => setForm({ ...form, price: v })} error={errors.price} />
            <TextInput placeholder="Area (sq.ft)" value={form.area} onChange={(v) => setForm({ ...form, area: v })} />
            <div>
              <select value={form.beds} onChange={(e) => setForm({ ...form, beds: e.target.value })} style={{ width: "100%", height: 42, border: "1px solid var(--line)", padding: "0 12px", fontSize: 13.5, marginBottom: 14 }}>
                {["Studio", "1", "2", "3", "4", "5+"].map((b) => <option key={b}>{b} {b !== "Studio" ? "BHK" : ""}</option>)}
              </select>
            </div>
          </div>
          <textarea placeholder="Describe your property — condition, nearby landmarks, why it's a good fit for a buyer…" rows={5} value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} style={{ width: "100%", border: "1px solid var(--line)", padding: "10px 12px", fontSize: 13.5, marginBottom: 18, resize: "vertical" }} />
          <label style={{ display: "block", border: "1.5px dashed var(--line)", padding: "26px 16px", textAlign: "center", marginBottom: 22, cursor: "pointer", background: "var(--stone)" }}>
            <input type="file" multiple accept="image/*" style={{ display: "none" }} onChange={(e) => setFileName(e.target.files.length ? `${e.target.files.length} file(s) selected` : "")} />
            <Building2 size={22} color="var(--charcoal-soft)" style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 14, fontWeight: 500 }}>{fileName || "Upload property images"}</div>
            <div style={{ fontSize: 12, color: "var(--charcoal-soft)", marginTop: 4 }}>PNG or JPG, up to 10 photos</div>
          </label>
          <button type="submit" className="btn btn-brass" style={{ width: "100%", justifyContent: "center" }}>Submit Property</button>
        </form>
      </div>
      <style>{`@media(max-width:640px){ #list-grid{ grid-template-columns:1fr !important; } }`}</style>
    </main>
  );
}

/* =================================================================
   FOOTER
================================================================= */
function Footer({ navigate, showToast }) {
  const [email, setEmail] = useState("");
  return (
    <footer style={{ background: "var(--ink)", color: "rgba(255,255,255,0.75)", paddingTop: 64 }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr", gap: 36, paddingBottom: 46, borderBottom: "1px solid rgba(255,255,255,0.12)" }} id="footer-grid">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ width: 30, height: 30, border: "1.5px solid #fff", display: "grid", placeItems: "center", fontFamily: "Fraunces,serif", fontWeight: 600, fontSize: 13, color: "#fff" }}>N</span>
            <span style={{ fontFamily: "Fraunces,serif", fontWeight: 600, fontSize: 17, color: "#fff" }}>NESTORA <span style={{ color: "#D9BE93" }}>REALTY</span></span>
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, marginBottom: 20, maxWidth: 280 }}>Helping you find properties that feel like home.</p>
          <div style={{ display: "flex", gap: 12 }}>
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <button key={i} onClick={() => showToast("Opening social page…")} style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.25)", background: "none", display: "grid", placeItems: "center" }}>
                <Icon size={14} color="#fff" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 13.5, marginBottom: 16, letterSpacing: "0.02em" }}>QUICK LINKS</div>
          {[["Buy", "search"], ["Rent", "search"], ["Commercial", "search"], ["Agents", "agents"], ["About", "about"], ["Contact", "contact"]].map(([l, k]) => (
            <button key={l} onClick={() => navigate(k)} style={{ display: "block", background: "none", border: "none", color: "inherit", fontSize: 13.5, marginBottom: 12, padding: 0 }}>{l}</button>
          ))}
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 13.5, marginBottom: 16, letterSpacing: "0.02em" }}>PROPERTY LOCATIONS</div>
          {LOCATIONS.map((l) => (
            <button key={l} onClick={() => navigate("search", { intent: { city: l } })} style={{ display: "block", background: "none", border: "none", color: "inherit", fontSize: 13.5, marginBottom: 12, padding: 0 }}>{l}</button>
          ))}
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 13.5, marginBottom: 16, letterSpacing: "0.02em" }}>STAY UPDATED</div>
          <p style={{ fontSize: 13, marginBottom: 14 }}>Get new listings before they go public.</p>
          <div style={{ display: "flex", gap: 6 }}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" style={{ flex: 1, border: "1px solid rgba(255,255,255,0.25)", background: "none", color: "#fff", padding: "10px 12px", fontSize: 13 }} />
            <button onClick={() => { if (email) { showToast("Subscribed to Nestora updates"); setEmail(""); } }} className="btn btn-brass" style={{ padding: "10px 14px" }}><Send size={14} /></button>
          </div>
        </div>
      </div>
      <div className="container" style={{ padding: "22px 28px", fontSize: 12.5, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <span>© {new Date().getFullYear()} Nestora Realty. All rights reserved.</span>
        <span>RERA compliant · Demo project for presentation purposes</span>
      </div>
      <style>{`@media(max-width:860px){ #footer-grid{ grid-template-columns:1fr 1fr !important; } }`}</style>
    </footer>
  );
}
