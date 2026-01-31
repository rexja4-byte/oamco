import { 
  Users, 
  Zap, 
  Truck, 
  HardHat, 
  Construction, 
  Anchor,
  ShieldCheck,
  Package,
  Flame,
  Sparkles
} from 'lucide-react';
import { ServiceItem, TeamMember, ContactInfo, HousekeepingRole, CivilRole, ElectricalRole, SafetyRole, LiftingRole, ScaffoldingRole, StoreRole, FireFightingRole } from './types';

export const COMPANY_NAME = "OAMCO";
export const COMPANY_FULL_NAME = "Afaq Al Omran AL masiya Contracting Company";

export const CONTACT_DETAILS: ContactInfo = {
  address: "4340 Umair Ibn Saad St, Az Zahir Dist, Makkah 24222, KSA",
  phone: "+966 54 523 5377",
  email: "oamcocontracting@gmail.com",
  domain: "www.oamcosa.com"
};

export const COMPANY_LEGAL = {
  crNumber: "7052798076",
  vatNumber: "3144522455",
  shortAddress: "MBPA4340",
  buildingNo: "4340",
  additionalNo: "7429",
  zipCode: "24222",
  street: "Umair Ibn Saad",
  district: "Az Zahir Dist"
};

const IMG_BASE = "https://oamcosa.com/image/all/";

export const SERVICES: ServiceItem[] = [
  {
    id: 'civil',
    title: 'Civil Department',
    description: 'Skilled workforce including Masons (Block/Plaster), Carpenters (Finishing/Shuttering), Steel Fixers, Plumbers, Painters, Welders (3G/4G/6G), Pipe Fitters, Drivers, and General Labor.',
    icon: Construction,
    image: `${IMG_BASE}labor.jpeg`
  },
  {
    id: 'electrical',
    title: 'Electrical Department',
    description: 'Expert Electricians, Electrical Foremen, A/C Technicians, Duct Fitters & Fabricators, Insulators, and support helpers for MEP projects.',
    icon: Zap,
    image: `${IMG_BASE}Building-Electrician.jpeg`
  },
  {
    id: 'safety',
    title: 'Safety Department',
    description: 'Certified HSE Trainers, Officers, and Supervisors ensuring site safety compliance, supported by efficient Document Controllers.',
    icon: ShieldCheck,
    image: `${IMG_BASE}safetyofficer.jpeg`
  },
  {
    id: 'lifting',
    title: 'Lifting & Rigging',
    description: 'Certified Riggers (Level 1, 2, 3), Lifting Supervisors, and licensed Operators for Cranes, ManLifts, and Fork Lifts.',
    icon: Anchor,
    image: `${IMG_BASE}Lifting-Supervisor.jpeg`
  },
  {
    id: 'scaffolding',
    title: 'Scaffolding Department',
    description: 'Professional Scaffolders, Scaffolding Supervisors, and Certified Inspectors ensuring safe structural access and support.',
    icon: HardHat,
    image: `${IMG_BASE}Scaffolding-Supervisor.jpeg`
  },
  {
    id: 'store',
    title: 'Store Department',
    description: 'Organized Storekeepers and Store Helpers for efficient material management and inventory control.',
    icon: Package,
    image: 'https://picsum.photos/800/600?random=6'
  },
  {
    id: 'firefighting',
    title: 'Fire Fighting Department',
    description: 'Specialized Fire Fighting Technicians for the installation, maintenance, and inspection of fire safety systems.',
    icon: Flame,
    image: `${IMG_BASE}Fire-Fighting-Technician.jpeg`
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping Staff',
    description: 'Staffing solutions including Room Attendants, Cleaners, Kitchen Helpers, Stewards/Waiters, and Bell Boys for the hospitality sector.',
    icon: Sparkles,
    image: `${IMG_BASE}Cleaner.jpeg`
  }
];

export const TEAM: TeamMember[] = [
  { name: "Mohammed Uddin", role: "Managing Director & CEO" },
  { name: "Mr. Jewel", role: "Director" },
  { name: "Sabbir Biswas", role: "General Manager & HR" },
  { name: "Abu Jafor", role: "IT Manager" },
  { name: "Arifuzzaman", role: "Coordinator" },
];

export const HOUSEKEEPING_ROLES: HousekeepingRole[] = [
  {
    title: "Room Attendant",
    description: "Highly trained staff dedicated to ensuring guest rooms are immaculate, comfortable, and inviting. Expertise in bed making, deep cleaning, and amenity replenishment.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Cleaner",
    description: "Efficient personnel for maintaining the highest standards of hygiene in lobbies, corridors, and public areas, creating a pristine environment for your guests.",
    image: `${IMG_BASE}Cleaner.jpeg`
  },
  {
    title: "Kitchen Helper",
    description: "Essential support for your culinary team, handling ingredient preparation, dishwashing, and kitchen sanitation to keep operations running smoothly.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Steward / Waiter",
    description: "Professional front-of-house staff with excellent etiquette, ready to serve food and beverages with a focus on guest satisfaction and dining experience.",
    image: "https://images.unsplash.com/photo-1626244243542-a393c3c2f0f0?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Bell Boy",
    description: "Welcoming and helpful staff to assist guests with luggage, provide information, and ensure a warm and professional first impression upon arrival.",
    image: "https://images.unsplash.com/photo-1583307525381-18e470877a5e?q=80&w=2574&auto=format&fit=crop"
  }
];

export const CIVIL_ROLES: CivilRole[] = [
  {
    title: "Mason (Block & Plaster)",
    description: "Expert craftsmen for laying blocks, bricks, and stones, as well as applying high-quality plaster finishes for structural and decorative purposes.",
    image: "https://images.unsplash.com/photo-1605112168532-a5e2d6b35d0e?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Carpenter (Shuttering & Finishing)",
    description: "Skilled carpenters for structural formwork (shuttering) and fine finishing work, ensuring precision in concrete molds and wooden fixtures.",
    image: `${IMG_BASE}carpenter.jpg`
  },
  {
    title: "Steel Fixer",
    description: "Specialists in cutting, bending, and installing steel rebar to reinforce concrete structures according to engineering drawings.",
    image: `${IMG_BASE}Steel-fixer.jpeg`
  },
  {
    title: "Welder (3G, 4G, 6G)",
    description: "Certified welders proficient in various positions (vertical, overhead, inclined), capable of handling structural steel and pipe welding tasks.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Plumber & Pipe Fitter",
    description: "Technicians for installing and maintaining water systems, sanitary drainage, and industrial piping layouts, including specialized Pipe Fitter Foremen.",
    image: `${IMG_BASE}plumber.jpeg`
  },
  {
    title: "Painter",
    description: "Professional painters for interior and exterior surfaces, delivering high-quality coating and finishing for residential and commercial projects.",
    image: `${IMG_BASE}painter.jpeg`
  },
  {
    title: "General Labor & Helpers",
    description: "Hardworking support staff (Labor, Lead Man, Flagman, Watchman) essential for site preparation, cleanup, and material handling.",
    image: `${IMG_BASE}labor.jpeg`
  },
  {
    title: "Foreman (General)",
    description: "Experienced site supervisors to oversee operations, coordinate teams, and ensure projects adhere to schedule and safety standards.",
    image: "https://images.unsplash.com/photo-1531816458010-fb7685eec548?q=80&w=2674&auto=format&fit=crop"
  },
  {
    title: "Drivers",
    description: "Reliable drivers for transporting materials, equipment, and personnel safely and efficiently across project sites.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2670&auto=format&fit=crop"
  }
];

export const ELECTRICAL_ROLES: ElectricalRole[] = [
  {
    title: "Electrical Foreman",
    description: "Experienced leaders who supervise on-site electrical installations, ensuring code compliance, safety adherence, and project timelines.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2669&auto=format&fit=crop"
  },
  {
    title: "Building Electrician",
    description: "Skilled professionals for residential and commercial wiring, lighting installation, and power distribution systems.",
    image: `${IMG_BASE}Building-Electrician.jpeg`
  },
  {
    title: "Industrial Electrician",
    description: "Specialists in maintaining and installing complex electrical systems, machinery controls, and high-voltage equipment in industrial settings.",
    image: `${IMG_BASE}Industrial-Electrician.jpeg`
  },
  {
    title: "A/C Technician (HVAC)",
    description: "Experts in the installation, maintenance, and repair of heating, ventilation, and air conditioning systems for comfort and air quality.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Duct Fitter & Fabricator",
    description: "Precision workers who fabricate, assemble, and install metal ductwork for HVAC systems, ensuring proper airflow and system efficiency.",
    image: `${IMG_BASE}Duct-Fitter.jpeg`
  },
  {
    title: "Insulator",
    description: "Technicians responsible for applying insulation to pipes, ductwork, and mechanical systems to conserve energy and control noise.",
    image: `${IMG_BASE}Insulator.jpeg`
  },
  {
    title: "Electrical Helper",
    description: "Reliable support staff assisting electricians with cable pulling, material handling, and basic site preparation tasks.",
    image: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=2671&auto=format&fit=crop"
  }
];

export const SAFETY_ROLES: SafetyRole[] = [
  {
    title: "HSE Manager",
    description: "Strategic leaders who oversee the entire safety management system, ensuring alignment with international standards and local regulations.",
    image: `${IMG_BASE}HSE-Manager.jpeg`
  },
  {
    title: "Safety Officer",
    description: "Vigilant professionals conducting site inspections, hazard identification, and ensuring every worker adheres to safety protocols.",
    image: `${IMG_BASE}safetyofficer.jpeg`
  },
  {
    title: "HSE Trainer",
    description: "Certified trainers responsible for educating the workforce on safety practices, emergency procedures, and equipment usage.",
    image: `${IMG_BASE}HSE-Training.jpeg`
  },
  {
    title: "Document Controller",
    description: "Organized specialists managing critical project documentation, compliance records, and safety reports with precision.",
    image: `${IMG_BASE}Document-Controller.jpeg`
  },
  {
    title: "Fire Watch / Standby Man",
    description: "Dedicated personnel for monitoring hot work areas and confined spaces to prevent accidents and ensure immediate emergency response.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2669&auto=format&fit=crop"
  }
];

export const LIFTING_ROLES: LiftingRole[] = [
  {
    title: "Lifting Supervisor",
    description: "Competent supervisors responsible for planning complex lifts, conducting risk assessments, and overseeing all rigging operations on site.",
    image: `${IMG_BASE}Lifting-Supervisor.jpeg`
  },
  {
    title: "Certified Rigger (Level 1, 2, 3)",
    description: "Qualified riggers skilled in attaching loads to lifting equipment, signaling operators, and ensuring load stability during movement.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Mobile Crane Operator",
    description: "Licensed operators for various capacities of mobile cranes, ensuring precise placement of heavy materials in dynamic site conditions.",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Tower Crane Operator",
    description: "Specialized operators for high-rise construction cranes, managing vertical transportation of materials with extreme accuracy.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Manlift / Forklift Operator",
    description: "Certified operators for telehandlers, scissors lifts, and forklifts to support material handling and access at heights.",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2670&auto=format&fit=crop"
  }
];

export const SCAFFOLDING_ROLES: ScaffoldingRole[] = [
  {
    title: "Scaffolding Supervisor",
    description: "Experienced leaders who plan scaffolding structures, ensure load-bearing capacity compliance, and oversee safe erection and dismantling processes.",
    image: `${IMG_BASE}Scaffolding-Supervisor.jpeg`
  },
  {
    title: "Scaffolding Inspector",
    description: "Certified inspectors responsible for verifying structural integrity, tagging scaffolds (Green/Red), and ensuring adherence to safety codes.",
    image: `${IMG_BASE}Scaffolding-Inspector.jpeg`
  },
  {
    title: "Scaffolder (Erector)",
    description: "Skilled technicians proficient in assembling and dismantling various types of scaffolding (Tube & Clamp, Cup-lock, System Scaffolds).",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Scaffolding Foreman",
    description: "Site leaders who coordinate scaffolding teams, manage material inventory, and ensure projects meet construction timelines efficiently.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2669&auto=format&fit=crop"
  },
  {
    title: "Scaffolding Helper",
    description: "Support staff essential for transporting materials, organizing components, and assisting erectors in safe and efficient operations.",
    image: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=2670&auto=format&fit=crop"
  }
];

export const STORE_ROLES: StoreRole[] = [
  {
    title: "Store Manager",
    description: "Strategic overseer of all warehouse operations, inventory systems, and logistics coordination to ensure seamless material flow.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Store Keeper",
    description: "Detail-oriented professionals responsible for receiving, issuing, and recording materials, ensuring accurate stock levels at all times.",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Material Controller",
    description: "Specialists who track material usage against project specifications, preventing wastage and forecasting procurement needs.",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Store Helper",
    description: "Essential support staff for loading, unloading, organizing shelves, and maintaining cleanliness within the storage facility.",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2670&auto=format&fit=crop"
  }
];

export const FIRE_FIGHTING_ROLES: FireFightingRole[] = [
  {
    title: "Fire Fighting Technician",
    description: "Specialized in the installation, maintenance, and testing of water-based fire suppression systems like sprinklers and hose reels.",
    image: `${IMG_BASE}Fire-Fighting-Technician.jpeg`
  },
  {
    title: "Fire Alarm Technician",
    description: "Experts in low-voltage fire detection systems, cabling, control panel termination, and system programming for rapid alert capability.",
    image: `${IMG_BASE}Fire-Alarm-Technician.jpeg`
  },
  {
    title: "Fire Fighting Foreman",
    description: "Site supervisors ensuring all fire protection installations meet Civil Defense regulations and project specifications.",
    image: `${IMG_BASE}Fire-Fighting-Foreman.jpeg`
  },
  {
    title: "Pipe Fitter (Fire Systems)",
    description: "Skilled fitters for high-pressure fire network piping, including grooved, threaded, and welded connections for reliable water supply.",
    image: `${IMG_BASE}Fire-Pipe-Fitter.jpeg`
  }
];