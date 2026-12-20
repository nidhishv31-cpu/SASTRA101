export type BuildingZone = 'academic' | 'research' | 'hostel' | 'admin' | 'life' | 'landmark';

export interface CampusBuilding {
  id: string;
  name: string;
  colorLabel: string;
  swatchHex: string;
  use: string;
  zone: BuildingZone;
}

export interface IdCardCode {
  id: string;
  colorName: string;
  group: string;
  tokenPrefix: 'green' | 'blue' | 'pink' | 'grey' | 'navy' | 'orange' | 'yellow';
}

export const ZONE_LABELS: Record<BuildingZone | 'all', string> = {
  all: 'All locations',
  academic: 'Academic blocks',
  hostel: 'Hostels',
  life: 'Dining & recreation',
  research: 'Research & library',
  admin: 'Admin & services',
  landmark: 'Landmarks & grounds',
};

// Strictly arranged alphabetically by building name; colors match the 2026 4K labeled campus map legend.
export const CAMPUS_BUILDINGS: CampusBuilding[] = [
  { id: 'ahalya', name: 'Ahalya Hostel', colorLabel: 'Boys Hostel', swatchHex: '#38BDF8', use: 'Inside-campus boys hostel (west wing)', zone: 'hostel' },
  { id: 'ananda-vihar', name: 'Ananda Vihar (AV)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'Girls hostel on the east side near Kamadhenu Annex', zone: 'hostel' },
  { id: 'anasuya', name: 'Anasuya Hostel (SO / SA)', colorLabel: 'Boys Hostel', swatchHex: '#38BDF8', use: 'Inside-campus boys hostel blocks (SO / SA)', zone: 'hostel' },
  { id: 'ask', name: 'Anusandhan Kendra (ASK 1, 2, 3, 4)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Central research labs, TBI / Biotech incubation (ASK 2), and Bajaj Research (ASK 3)', zone: 'research' },
  { id: 'arundhathi', name: 'Arundhathi Hostel', colorLabel: 'Boys Hostel', swatchHex: '#38BDF8', use: 'Inside-campus boys hostel near Green Bunnies', zone: 'hostel' },
  { id: 'cnk', name: 'Chanakya (CNK)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Law, Training & Placement', zone: 'academic' },
  { id: 'chith-vihar', name: 'Chith Vihar', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Management & teaching labs', zone: 'academic' },
  { id: 'cricket-ground', name: 'Cricket Ground', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Freshers orientation area & cricket pitch', zone: 'landmark' },
  { id: 'football-field', name: 'Football Field', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Outdoor sports ground south of Southern Canopy', zone: 'landmark' },
  { id: 'gnana-vihar', name: 'Gnana Vihar & Admin', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'VC & Registrar offices, Student Affairs, CUB Bank & ATM', zone: 'admin' },
  { id: 'green-bunnies', name: 'Green Bunnies', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'Open-air canteen plaza beside Arundhathi Hostel', zone: 'life' },
  { id: 'green-cafe', name: 'Green Cafe', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'Coffee & snacks kiosk between VKJ, Maruti Indoor, and ASK 1', zone: 'life' },
  { id: 'jiva-janthu', name: 'Jiva Janthu Pariksha Kendra', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Animal House & biology research laboratories', zone: 'research' },
  { id: 'jvc-jnc', name: 'JVC / JNC (Jiva / Jana Chaitanya)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Biotechnology (JVC) & Chemical Engineering (JNC)', zone: 'academic' },
  { id: 'kamadhenu-annex', name: 'Kamadhenu Annex (Mega Mess)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'Girls hostel & Mega Mess dining facility', zone: 'hostel' },
  { id: 'library', name: 'KRC (Saraswati Sadan Library)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Knowledge Resource Centre — Central Library between SoC and LTC', zone: 'research' },
  { id: 'krishna-canteen', name: 'Krishna Canteen (KC)', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'Largest campus canteen located south of LTC between VV and VKJ', zone: 'life' },
  { id: 'ltc', name: 'LTC (Lecture Theatre Complex)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Central lecture halls, Computer Science classrooms & faculty offices', zone: 'academic' },
  { id: 'entrance', name: 'Main Gate & Foot Overbridge', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Main campus entrance and NH 83 pedestrian overbridge toward Vinaya Hostel', zone: 'landmark' },
  { id: 'maruti-indoor', name: 'Maruti Indoor Stadium', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Indoor badminton, table tennis & basketball complex', zone: 'landmark' },
  { id: 'mega-hostel', name: 'Mega Hostel (Kamadhenu New)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'Large girls hostel complex on the east side', zone: 'hostel' },
  { id: 'nmv', name: 'Nirman Vihar (NMV)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Civil Engineering & auditorium', zone: 'academic' },
  { id: 'old-canopy', name: 'Old Canopy', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'Classic campus canopy hangout / dining landmark near SAC', zone: 'life' },
  { id: 'paramananda-vihar', name: 'Paramananda Vihar (PV)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'Girls hostel block in the north-east hostel cluster', zone: 'hostel' },
  { id: 'rlv', name: 'Rajalakshmi Vihar (RLV)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'First-year girls hostel on the far east edge', zone: 'hostel' },
  { id: 'registrar', name: 'Registrar & Admin Offices', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Registrar, Finance & main university administration (near Gnana Vihar)', zone: 'admin' },
  { id: 'sac', name: 'SAC (Student Activity Centre)', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Boys weekday lunch mess + Gym upstairs + Sports equipment', zone: 'life' },
  { id: 'sv', name: 'Sadanandha Vihar (SV — Old / Single / New)', colorLabel: 'Boys Hostel', swatchHex: '#38BDF8', use: 'Inside-campus boys hostel blocks (south-west wing)', zone: 'hostel' },
  { id: 'sps', name: 'Sandipani Sadan (SPS)', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'First-year girls hostel in the south-east cluster', zone: 'hostel' },
  { id: 'sashe', name: 'SASHE', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Arts, Sciences, Humanities & Education + 1st-year & MBA classes', zone: 'academic' },
  { id: 'sat-vihar', name: 'Sat Vihar (Polytechnic)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Polytechnic classrooms, labs & principal office', zone: 'academic' },
  { id: 'shanmuga-canteen', name: 'Shanmuga Canteen', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'South Indian canteen pavilion on the south side of Chith Vihar (east of Southern Canopy)', zone: 'life' },
  { id: 'soc', name: 'SoC (School of Computing)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Computing dean office, labs & lecture halls', zone: 'academic' },
  { id: 'southern-canopy', name: 'Southern Canopy', colorLabel: 'Canteen & Cafe', swatchHex: '#FF7341', use: 'Open food court & drinks strip directly above the Football Field', zone: 'life' },
  { id: 'tdc', name: 'TDC (Technology Development Centre)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'MHI-funded projects, workshops & training facilities', zone: 'research' },
  { id: 'temple', name: 'Temple', colorLabel: 'Sports & Facility', swatchHex: '#34D399', use: 'Campus prayers below Polytechnic (avoid wearing shorts nearby)', zone: 'landmark' },
  { id: 'tifac-core', name: 'TIFAC Core (Manisha)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Server room, CISH & hostel Wi-Fi registration', zone: 'research' },
  { id: 'vashista', name: 'Vashista Hostel', colorLabel: 'Girls Hostel', swatchHex: '#F472B6', use: 'Girls hostel near Quarters Gate on the north-east side', zone: 'hostel' },
  { id: 'vidya-vihar', name: 'Vidya Vihar (SoE)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Education classrooms & faculty rooms', zone: 'academic' },
  { id: 'vv', name: 'Vidyut Vihar (VV)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Electrical & Electronics Engineering (SEEE) & auditorium', zone: 'academic' },
  { id: 'vignana-vihar', name: 'Vignana Vihar', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'Gurunath Stores, Abirami Xerox, Medical Clinic & Post Office', zone: 'admin' },
  { id: 'vinaya', name: 'Vinaya Hostel (Blocks 1, 2 & 3)', colorLabel: 'Boys Hostel', swatchHex: '#38BDF8', use: 'Boys hostel complex directly across NH 83 via the Main Gate Foot Overbridge', zone: 'hostel' },
  { id: 'vkj', name: 'Vishwakarma Joth (VKJ)', colorLabel: 'Academic & Research', swatchHex: '#F5B749', use: 'School of Mechanical Engineering & 1st-year lecture halls', zone: 'academic' },
];

export const ID_CARD_CODES: IdCardCode[] = [
  { id: 'id-green', colorName: 'Green', group: 'Day Scholars', tokenPrefix: 'green' },
  { id: 'id-blue', colorName: 'Blue', group: 'Vinaya Hostelers (Boys)', tokenPrefix: 'blue' },
  { id: 'id-pink', colorName: 'Pink', group: 'Hosteler Girls', tokenPrefix: 'pink' },
  { id: 'id-grey', colorName: 'Grey', group: 'Boys Inside Hostel', tokenPrefix: 'grey' },
  { id: 'id-navy', colorName: 'Dark Blue', group: 'Faculty', tokenPrefix: 'navy' },
  { id: 'id-orange', colorName: 'Orange', group: 'Research Scholars', tokenPrefix: 'orange' },
  { id: 'id-yellow', colorName: 'Yellow', group: 'Polytechnic', tokenPrefix: 'yellow' },
];
