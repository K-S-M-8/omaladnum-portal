// components/omaladnumData.ts

export const OMALADNUM_IDENTITY = {
  legalName: "Omaladnum (Pty) Ltd.",
  tagline: "Architecting Sustainable Spaces for a Unified Future",
  registry: "2025 / Group Division 04",
  hq: "Johannesburg, South Africa",
  framework: "ABIL Model // Acquire. Build. Institutionalize. Lease."
};

export const ASSET_SECTORS = [
  {
    code: "SEC-01",
    title: "Urban Residential High-Rises",
    metric: "0% Unit Sales // 100% Asset Retention",
    desc: "Aggressive land banking and engineering of luxury residential spaces. Permanent title retention ensures long-term monthly cash flow isolation lines."
  },
  {
    code: "SEC-02",
    title: "Grade-A Commercial Hubs",
    metric: "Corporate Tri-Net (NNN) Leases",
    desc: "Premium commercial blocks designed with Dubai-style corporate design aesthetics, optimized for multinational enterprises and technology sectors."
  },
  {
    code: "SEC-03",
    title: "Logistical & Heavy Industrial Zones",
    metric: "Hyper-Scale Automated Distribution",
    desc: "Strategic land acquisition along prime transport corridors. Engineered for high-throughput logistics, manufacturing, and deep cold storage."
  }
];

export const SPECIALIZED_TRACKS = [
  {
    code: "TRACK-04",
    title: "Premium Hospitality Operations",
    focus: "Luxury Lodges & Transit Hotels"
  },
  {
    code: "TRACK-05",
    title: "Decentralized Educational Hubs",
    focus: "Technologically Advanced Campuses"
  },
  {
    code: "TRACK-06",
    title: "Clinical & Bio-Tech Complexes",
    focus: "Unda Medical Architecture Alignment"
  }
];

export interface PropertyListing {
  id: string;
  title: string;
  location: string;
  intent: 'buy' | 'rent';
  sector: 'residential' | 'commercial' | 'industrial' | 'land' | 'development';
  price: string;
  specs: string;
  image: string;
  featured?: boolean;
}

export const REAL_ESTATE_LISTINGS: PropertyListing[] = [
  // ==========================================
  // ORIGINAL PRESET LISTINGS (001 - 005)
  // ==========================================
  {
    id: "OM-RES-001",
    title: "The Horizon Glass Penthouse Cluster",
    location: "Sandton, Johannesburg",
    intent: "buy",
    sector: "residential",
    price: "R32,500,000",
    specs: "5 Bed // 6.5 Bath // Multi-tier Security Matrix // Private Pool",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-COM-002",
    title: "The Obsidian AAA-Grade Headquarters",
    location: "Pretoria Rosebank Corridor",
    intent: "rent",
    sector: "commercial",
    price: "R450,000 / Month",
    specs: "4,500 m² // Dubai-Style Glass Facade // Full Off-Grid Backup",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-IND-003",
    title: "Hyper-Scale Cold Storage Logistic Node",
    location: "Midrand Logistics Park",
    intent: "rent",
    sector: "industrial",
    price: "R185,000 / Month",
    specs: "2,800 m² Warehouse // 14m Eaves Height // 3-Phase Power",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-LND-004",
    title: "Strategic Infrastructure Greenfield Site",
    location: "Lanseria Smart City Zone",
    intent: "buy",
    sector: "land",
    price: "R18,900,000",
    specs: "5.4 Hectares // High-Yield Zoning Approved // N14 Highway Proximity",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-DEV-005",
    title: "The Alamo Luxury Precinct (Phase 1)",
    location: "Bryanston, Johannesburg",
    intent: "buy",
    sector: "development",
    price: "From R8,500,000",
    specs: "Exclusive Modernist Developments // Sustainable Smart Grid Integration",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },

  // ==========================================
  // EXPANDED RESIDENTIAL SECTOR (006 - 018)
  // ==========================================
  {
    id: "OM-RES-006",
    title: "Ultra-Modern Architectural Masterpiece",
    location: "Steyn City, Johannesburg",
    intent: "buy",
    sector: "residential",
    price: "R45,000,000",
    specs: "6 Bed // 7 Bath // Infinity Pool // Automation Matrix // Golf Views",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-RES-007",
    title: "Glass & Off-Shutter Concrete Pavilion",
    location: "Waterfall Equestrian Estate",
    intent: "buy",
    sector: "residential",
    price: "R62,000,000",
    specs: "5 Bed // 6 Bath // 8 Garages // Helipad Access // Off-Grid Solar",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-RES-008",
    title: "Cape Vernacular Premium Estate Residence",
    location: "Val de Vie, Paarl",
    intent: "buy",
    sector: "residential",
    price: "R38,500,000",
    specs: "4 Bed // 4.5 Bath // Vineyard Views // Private Wine Cellar // 3 Garages",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-009",
    title: "Ocean-Front Coastal Masterpiece",
    location: "Zimbali Coastal Resort, Ballito",
    intent: "buy",
    sector: "residential",
    price: "R55,000,000",
    specs: "6 Bed // 6 Bath // Panoramic Indian Ocean Views // Multi-tier Decks",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-010",
    title: "Minimalist Atlantic Seaboard Pavilion",
    location: "Clifton, Cape Town",
    intent: "buy",
    sector: "residential",
    price: "R115,000,000",
    specs: "4 Bed // 4 Bath // Suspended Edge Pool // Imported Italian Kitchen",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-RES-011",
    title: "High-Tech Executive Smart Home",
    location: "Waterfall Country Estate",
    intent: "rent",
    sector: "residential",
    price: "R75,000 / Month",
    specs: "4 Bed // 4 Bath // Control4 Home Automation // Backup Water Systems",
    image: "https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-012",
    title: "Classic Italianate Corporate Manor",
    location: "Hyde Park, Johannesburg",
    intent: "buy",
    sector: "residential",
    price: "R29,000,000",
    specs: "5 Bed // 5 Bath // Manicured Gardens // Guardhouse // Olympic Pool",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-013",
    title: "Modernist Forest Sanctuary Residence",
    location: "Southdowns Estate, Centurion",
    intent: "buy",
    sector: "residential",
    price: "R18,500,000",
    specs: "4 Bed // 4 Bath // Natural Stone Finishes // Direct Pasture Access",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-014",
    title: "Eco-Friendly Luxury Estate Villa",
    location: "Serengeti Golf Estate, Kempton Park",
    intent: "buy",
    sector: "residential",
    price: "R14,200,000",
    specs: "5 Bed // 4.5 Bath // Double Glazing // Automated Irrigation Array",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-015",
    title: "Sleek Sky-Luxury Ocean Apartment",
    location: "Umhlanga Ridge, Durban",
    intent: "buy",
    sector: "residential",
    price: "R24,500,000",
    specs: "3 Bed // 3 Bath // Wrap-around Balcony Matrix // Wellness Spa Access",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-016",
    title: "Contemporary Countryside Manor",
    location: "Blair Atholl Golf Estate",
    intent: "buy",
    sector: "residential",
    price: "R34,000,000",
    specs: "5 Bed // 5.5 Bath // Deep Verandas // Secondary Guest Cottage Footprint",
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-017",
    title: "Executive Water-Facing Villa",
    location: "Eagle Canyon Golf Estate",
    intent: "rent",
    sector: "residential",
    price: "R55,000 / Month",
    specs: "4 Bed // 3.5 Bath // Overlooking Primary Water Feature // Indoor Flow",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-RES-018",
    title: "The Meridian Penthouse Suite",
    location: "Sandton Central, Johannesburg",
    intent: "rent",
    sector: "residential",
    price: "R85,000 / Month",
    specs: "3 Bed // 3.5 Bath // Fully Furnished // Concierge // Biometric Lift",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
  },

  // ==========================================
  // EXPANDED COMMERCIAL SECTOR (019 - 030)
  // ==========================================
  {
    id: "OM-COM-019",
    title: "Grade-A Commercial Corporate HQ",
    location: "Sandton Central, Johannesburg",
    intent: "buy",
    sector: "commercial",
    price: "R185,000,000",
    specs: "12,000 m² GLA // 4-Star Green Star Rating // Premium Glass Facade // 450 Bays",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-020",
    title: "Premium Tech & Media Hub Campus",
    location: "Rosebank, Johannesburg",
    intent: "rent",
    sector: "commercial",
    price: "R380,000 / Month",
    specs: "1,800 m² GLA // Collaborative Office Zones // Cleanroom Server Nodes",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-021",
    title: "Canal-Fronting Office Pavilion",
    location: "Century City, Cape Town",
    intent: "buy",
    sector: "commercial",
    price: "R95,000,000",
    specs: "5,400 m² GLA // Structural Flexibility // Advanced Variable HVAC Allocation",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-022",
    title: "High-Visibility Highway Showroom",
    location: "Woodmead, Johannesburg",
    intent: "rent",
    sector: "commercial",
    price: "R145,000 / Month",
    specs: "850 m² GLA // M1/N1 Highway Exposure // Expansive Display Windows",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-023",
    title: "Boutique Medical & Clinical Suite",
    location: "Melrose Arch, Johannesburg",
    intent: "buy",
    sector: "commercial",
    price: "R42,000,000",
    specs: "1,200 m² GLA // Partitioned Clinical Labs // Dual Power & Water Backups",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-024",
    title: "Financial District Commercial Block",
    location: "Foreshore, Cape Town",
    intent: "buy",
    sector: "commercial",
    price: "R210,000,000",
    specs: "15,500 m² GLA // Multi-Tenant Structure // 360-Degree Table Mountain Views",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-025",
    title: "Premium Creative Studio Workspace",
    location: "Durban North, Durban",
    intent: "rent",
    sector: "commercial",
    price: "R65,000 / Month",
    specs: "420 m² GLA // Industrial Loft Conversion // Acoustic Insulation Framework",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-026",
    title: "Decentralized Suburban Office Block",
    location: "Menlo Park, Pretoria",
    intent: "buy",
    sector: "commercial",
    price: "R28,500,000",
    specs: "2,100 m² GLA // Modern Aesthetic // Anchor Tenant Secured Until 2029",
    image: "https://images.unsplash.com/photo-1577416418012-78d400e939ce?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-027",
    title: "Luxury Coworking Ecosystem Facility",
    location: "Umhlanga Rocks, Durban",
    intent: "rent",
    sector: "commercial",
    price: "R220,000 / Month",
    specs: "1,100 m² GLA // Turnkey Layout // Biometric Boardroom Access Pipeline",
    image: "https://images.unsplash.com/photo-1497366858526-080114d6cc66?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-028",
    title: "Multi-Storey Core Retail Plaza",
    location: "Stellenbosch Central",
    intent: "buy",
    sector: "commercial",
    price: "R74,000,000",
    specs: "3,800 m² GLA // High Pedestrian Traffic // Preserved Historical Facade",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-029",
    title: "Banking Precinct Financial Headquarters",
    location: "Marshalltown, Johannesburg CBD",
    intent: "buy",
    sector: "commercial",
    price: "R135,000,000",
    specs: "22,000 m² GLA // Deep Sub-Level Vaulting // High Security Perimeter",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-COM-030",
    title: "Mixed-Use Commercial Office Hub",
    location: "Bedfordview, Germiston",
    intent: "buy",
    sector: "commercial",
    price: "R48,000,000",
    specs: "2,900 m² GLA // Street-Level Retail Frontage // Two Levels Open Plan Workspace",
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1200&q=80"
  },

  // ==========================================
  // EXPANDED INDUSTRIAL & LOGISTICS (031 - 040)
  // ==========================================
  {
    id: "OM-IND-031",
    title: "Mega-Scale Logistical Distribution Hub",
    location: "Pomona, Kempton Park",
    intent: "buy",
    sector: "industrial",
    price: "R142,000,000",
    specs: "25,000 m² Footprint // 15m Clear Eaves // FM2 Flatness Floor // FM Global Fire",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-032",
    title: "Heavy Engineering Workshop Facility",
    location: "Alrode, Alberton",
    intent: "buy",
    sector: "industrial",
    price: "R36,000,000",
    specs: "8,500 m² Floor Area // Dual 25-Ton Gantry Cranes // 2 MVA Power Supply",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-033",
    title: "Premium Cold-Chain Storage Complex",
    location: "Montague Gardens, Cape Town",
    intent: "rent",
    sector: "industrial",
    price: "R520,000 / Month",
    specs: "4,200 m² Blast-Freezer Footprint // Variable Temp Zones // Rapid Shutters",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-034",
    title: "High-Security Intermodal Depot",
    location: "Cato Ridge, KwaZulu-Natal",
    intent: "buy",
    sector: "industrial",
    price: "R88,000,000",
    specs: "45,000 m² Superlink Yard // Fuel Dispensing Bunker // Weighbridge Grid",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-035",
    title: "Light Industrial Matrix Units",
    location: "Linbro Park, Sandton",
    intent: "rent",
    sector: "industrial",
    price: "R95,000 / Month",
    specs: "1,100 m² GLA // Secure Industrial Estate // Mezzanine Executive Offices",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-036",
    title: "SAHPRA Pharma-Compliant Warehouse",
    location: "Longmeadow Business Estate",
    intent: "buy",
    sector: "industrial",
    price: "R64,500,000",
    specs: "5,800 m² Floor Plan // Environment Control Matrix // Sterile Dispatch Locks",
    image: "https://images.unsplash.com/photo-1565610224952-b7e689ff1c25?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-037",
    title: "Automotive Assembly & Engineering Plant",
    location: "Rosslyn, Pretoria",
    intent: "buy",
    sector: "industrial",
    price: "R110,000,000",
    specs: "14,000 m² Footprint // Exhaust Filtration Array // Compressed Air Lines",
    image: "https://images.unsplash.com/photo-1530047625168-4b18fa619f4c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-038",
    title: "E-Commerce Micro-Fulfillment Terminal",
    location: "Midrand Industrial Area",
    intent: "rent",
    sector: "industrial",
    price: "R180,000 / Month",
    specs: "2,400 m² // Optimized Cross-Docking Setup // Superlink Turning Circle",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-039",
    title: "Hyper-Scale Tier III Data Center Farm",
    location: "Brackenfell, Cape Town",
    intent: "buy",
    sector: "industrial",
    price: "R175,000,000",
    specs: "3,500 m² Specialized Facility // Redundant Fiber Rings // Direct Grid Injection",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-IND-040",
    title: "General Maritime Logistics Factory",
    location: "New Germany, Pinetown",
    intent: "rent",
    sector: "industrial",
    price: "R45,000 / Month",
    specs: "680 m² // High-Load Flooring Layout // Direct Port Access Freeways",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80"
  },

  // ==========================================
  // EXPANDED LAND & STRATEGIC SITES (041 - 045)
  // ==========================================
  {
    id: "OM-LND-041",
    title: "Industrial Master-Zoned serviced Land",
    location: "Coega IDZ, Gqeberha",
    intent: "buy",
    sector: "land",
    price: "R42,000,000",
    specs: "12.5 Hectares // Customs-Controlled Benefits // Deep Infrastructure Nodes",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-LND-042",
    title: "Commercial Mixed-Use Infill Erf",
    location: "Waterfall City, Midrand",
    intent: "buy",
    sector: "land",
    price: "R78,000,000",
    specs: "8,400 m² // High-Density Rights Obtained // Central Retail Proximity",
    image: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-LND-043",
    title: "High-Density Residential Land Plot",
    location: "Steyn City Boundaries",
    intent: "buy",
    sector: "land",
    price: "R110,000,000",
    specs: "4.8 Hectares // Proposed Townhouse Footprint // EIA Certification Cleared",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-LND-044",
    title: "Macro-Agricultural Cultivation Land",
    location: "Franschhoek Valley",
    intent: "buy",
    sector: "land",
    price: "R65,000,000",
    specs: "35 Hectares // High Water-Right Allocations // Pre-Zoned Export Soil",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-LND-045",
    title: "Superlink Staging Yard Land",
    location: "Heidelberg Highway Corridor",
    intent: "rent",
    sector: "land",
    price: "R90,000 / Month",
    specs: "15,000 m² // Compacted G5 Sub-base // Electrified High Security Boundary",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
  },

  // ==========================================
  // EXPANDED DEVELOPMENT PIPELINE (046 - 050)
  // ==========================================
  {
    id: "OM-DEV-046",
    title: "The Mundalamo Sky Tower Concept",
    location: "Sandton Financial Core",
    intent: "buy",
    sector: "development",
    price: "R620,000,000",
    specs: "Proposed 28-Storey Net-Zero Skyscraper // Kinetic Glass Facade // Skygardens",
    image: "https://images.unsplash.com/photo-1428360938179-fd3144e8465b?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "OM-DEV-047",
    title: "Omaladnum Eco-Luxury Lifestyle Enclave",
    location: "Lanseria Smart City Node",
    intent: "buy",
    sector: "development",
    price: "Price on Application",
    specs: "350 Off-Grid Sustainable Villas // Integrated Micro-Grid Energy Network",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-DEV-048",
    title: "Next-Gen Automated Logistics Infrastructure",
    location: "Klipriver Industrial Zone",
    intent: "rent",
    sector: "development",
    price: "R120 / m² GLA",
    specs: "Proposed 40,000 m² Facility // Custom Design-to-Suit Matrix for Tech Tenants",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-DEV-049",
    title: "The Infinity Heights High-Rise",
    location: "Green Point, Cape Town",
    intent: "buy",
    sector: "development",
    price: "From R4,500,000",
    specs: "Off-Plan Booking Portal // Luxury 1-3 Bed Minimalist Residences // Concierge",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "OM-DEV-050",
    title: "Omaladnum Maritime Logistics Terminal",
    location: "Bayhead Maritime Precinct, Durban",
    intent: "rent",
    sector: "development",
    price: "Price on Application",
    specs: "Approved Port Staging Proposal // Direct Rail Siding Splicing // Heavy Cranes",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
  }
];