import { CAMPUS_BUILDINGS } from './campusDirectory';

export interface SearchEntry {
  id: string;
  title: string;
  sectionId: string;
  chapter: string;
  keywords: string;
  summary: string;
}

const CORE_TOPICS: SearchEntry[] = [
  {
    id: 'topic-calendar',
    title: 'Reopening Date & Academic Calendar',
    sectionId: 'before-arrival',
    chapter: '01 · Before arrival',
    keywords: 'august 1 2025 reopening calendar btech sastra edu',
    summary: 'B.Tech reopening August 1, 2025 + official SASTRA Academic Calendar.',
  },
  {
    id: 'topic-documents',
    title: 'Admission Documents Checklist',
    sectionId: 'before-arrival',
    chapter: '01 · Before arrival',
    keywords: 'aadhaar 10th 12th marksheet tc index card photos jee migration emis',
    summary: 'e-Aadhaar, mark sheets, original TC, Index card, EMIS, JEE scorecard.',
  },
  {
    id: 'topic-essentials',
    title: 'Hostel Packing Essentials & Shops',
    sectionId: 'before-arrival',
    chapter: '01 · Before arrival',
    keywords: 'cot 3x6 mattress extension cord locks hangers 991ms paracetamol gurunath',
    summary: 'Interactive checklist for bed, bath, health, utensils, and stationery.',
  },
  {
    id: 'topic-allotment',
    title: 'Room Allotment (Boys & Girls)',
    sectionId: 'hostel-rules',
    chapter: '02 · Hostels & rules',
    keywords: 'ahalya 4 sharing arundhathi 2 sharing grey id 4 in 1 5 in 1 sps rlv drive photos videos random allotment vani vihar',
    summary: 'Random allotment: Boys Ahalya (4-sharing) / Arundhathi (2-sharing), Girls 4/5-in-1 (SPS/RLV) + Drive gallery.',
  },
  {
    id: 'topic-laundry-milk',
    title: 'Laundry, Hot Water & Milk Timings',
    sectionId: 'hostel-rules',
    chapter: '02 · Hostels & rules',
    keywords: 'washing machine 110 dhobi 20 iron hot water restroom milk 6:30 5:30 9:00',
    summary: '₹110 machine wash, ₹20 dhobi, common restrooms, and 3 daily milk slots.',
  },
  {
    id: 'topic-attendance-dress',
    title: 'Face Recognition, Dress Code & Outings',
    sectionId: 'hostel-rules',
    chapter: '02 · Hostels & rules',
    keywords: 'roll call 8:30 9:30 5:40 6:30 formals shorts temple weekend outing dosa leave swi',
    summary: 'Biometric timings, campus dress code, weekend outings, and SWI/DOSA leave.',
  },
  {
    id: 'topic-id-cards',
    title: 'ID Card Lanyard Color Codes',
    sectionId: 'campus-map',
    chapter: '03 · Campus & IDs',
    keywords: 'green blue pink grey dark blue orange yellow lanyard day scholar vinaya faculty',
    summary: 'All 7 lanyard colors from Day Scholars to Faculty and Research Scholars.',
  },
  {
    id: 'topic-khaki',
    title: 'Timetable, 1st Sem Subjects & Khaki Lab Uniform',
    sectionId: 'academics',
    chapter: '04 · Academics & GPA',
    keywords: '8:45 5:15 6 hours eng140 cse111 mat154 cse101r01 phy101r02 chy101r01 eee101r02 eie101r02 mec102 civ103 mec103 group i ii credits khaki uniform black leather shoes',
    summary: 'Daily 8:45–5:15 schedule, full 1st-sem subjects table (20/21 credits), and Khaki lab uniform.',
  },
  {
    id: 'topic-cia-cgpa',
    title: 'CIAs, End-Sem Exams & SGPA Calculator',
    sectionId: 'academics',
    chapter: '04 · Academics & GPA',
    keywords: 'cia 50 marks best 2 3rd full portion end sem 100 cgpa sgpa formula sastra4you',
    summary: 'Best 2 of 3 CIAs (50) + End-Sem (50) + live interactive SGPA calculator.',
  },
  {
    id: 'topic-80-attendance',
    title: '75% Per-Course Attendance Rule & Condonation Tiers',
    sectionId: 'academics',
    chapter: '04 · Academics & GPA',
    keywords: '75% 70% 65% 60% condonation fee caution deposit special classes mooc repeat semester jan 28 2026 bunk etiquette',
    summary: '75% per course (effective Jan 28, 2026): 70–74% condonation, 65–69% + deposit, 60–64% special classes, <60% MOOC/repeat.',
  },
  {
    id: 'topic-laptop-apps',
    title: 'Laptop, FreeCAD, Phone Policy, Material Hub & Student Apps',
    sectionId: 'apps-and-hub',
    chapter: 'Student apps & Hub',
    keywords: 'laptop optional freecad mobile compiler phone silent classroom material hub sastranet student portal unify studentverse sastra home play store app store ios android',
    summary: 'Updated Material Hub link plus Play Store / App Store links for Sastranet, Student Portal, Unify, Studentverse, and Sastra Home.',
  },
  {
    id: 'topic-swi-abc',
    title: 'SWI, College Email & ABC ID',
    sectionId: 'portals-banking',
    chapter: '05 · Portals & CUB',
    keywords: 'swi student web interface sastra.ac.in dob abc id academic bank credits',
    summary: 'SWI access after 2 weeks, registernumber@sastra.ac.in email, and ABC ID guide.',
  },
  {
    id: 'topic-cub',
    title: 'CUB Banking Setup (4 Steps)',
    sectionId: 'portals-banking',
    chapter: '05 · Portals & CUB',
    keywords: 'city union bank cub customer id netbanking transaction password atm pin',
    summary: 'Step-by-step activation of your City Union Bank account and ATM card.',
  },
  {
    id: 'topic-mess',
    title: 'Mess Timings & Vegetarian Dining Rules',
    sectionId: 'mess-sports',
    chapter: '06 · Mess, gym & Wi-Fi',
    keywords: 'breakfast lunch snacks dinner vegetarian non veg day scholar sac a la carte dosa noodles',
    summary: '4 daily meal slots, strict veg hostel policy, and anti-trespassing rules.',
  },
  {
    id: 'topic-sports-gym',
    title: 'SAC Gym Hours, Fuera & Maruti Stadium',
    sectionId: 'mess-sports',
    chapter: '06 · Mess, gym & Wi-Fi',
    keywords: 'gym sac 5:30 4:30 6:30 3:00 fuera badminton table tennis maruti non-marking shoes',
    summary: 'Boys & Girls SAC gym hours, sports equipment deposit, and Maruti indoor rules.',
  },
  {
    id: 'topic-wifi-cycles',
    title: 'Hostel Wi-Fi (TIFAC) & Campus Commute',
    sectionId: 'mess-sports',
    chapter: '06 · Mess, gym & Wi-Fi',
    keywords: 'wifi 2-5 mbps tifac manisha blocked gaming social media youtube discord cycles walkable',
    summary: '2–5 Mbps registration at TIFAC/Manisha, blocked services, and walkable campus.',
  },
  {
    id: 'topic-internships',
    title: 'Internships, ASK Research & Minor / ACRS',
    sectionId: 'culture-growth',
    chapter: '07 · Culture & advice',
    keywords: 'ask research labs internship noc dosa scam coursera edx minor acrs 8th sem open electives',
    summary: 'ASK research blocks, NOC process, avoiding fake internships, and Minor/ACRS.',
  },
  {
    id: 'topic-fests-tbi',
    title: 'Kuruksastra, Seniors, TBI & Lost-and-Found',
    sectionId: 'culture-growth',
    chapter: '07 · Culture & advice',
    keywords: 'kuruksastra cultural fest zero ragging tamil telugu hindi english sastratbi e-cell lost found advice',
    summary: 'Zero-ragging culture, 4-day Kuruksastra fest, SASTRA TBI, and lost-item rules.',
  },
];

const BUILDING_ENTRIES: SearchEntry[] = CAMPUS_BUILDINGS.map((b) => ({
  id: `bldg-${b.id}`,
  title: `${b.name} (${b.colorLabel})`,
  sectionId: 'campus-map',
  chapter: '03 · Campus directory',
  keywords: `${b.name} ${b.use} ${b.colorLabel} ${b.zone}`.toLowerCase(),
  summary: b.use,
}));

export const SEARCH_INDEX: SearchEntry[] = [...CORE_TOPICS, ...BUILDING_ENTRIES];
