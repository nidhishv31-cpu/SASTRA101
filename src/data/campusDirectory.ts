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

export const CAMPUS_BUILDINGS: CampusBuilding[] = [
  { id: 'entrance', name: 'Entrance', colorLabel: 'Red', swatchHex: '#DC2626', use: 'Main campus entry and exit gate', zone: 'landmark' },
  { id: 'cnk', name: 'CNK', colorLabel: 'Light green', swatchHex: '#86EFAC', use: 'School of Law', zone: 'academic' },
  { id: 'sat-vihar', name: 'Sat Vihar', colorLabel: 'Unmarked', swatchHex: '#94A3B8', use: 'Polytechnic classrooms', zone: 'academic' },
  { id: 'ahalya', name: 'Ahalya', colorLabel: 'Below / Light green', swatchHex: '#86EFAC', use: 'Boys hostel', zone: 'hostel' },
  { id: 'arundhati', name: 'Arundhati', colorLabel: 'Light brown', swatchHex: '#D99B66', use: 'Boys hostel', zone: 'hostel' },
  { id: 'temple', name: 'Temple', colorLabel: 'Below Polytechnic', swatchHex: '#D97706', use: 'Campus prayers (avoid wearing shorts nearby)', zone: 'landmark' },
  { id: 'registrar', name: 'Registrar', colorLabel: 'Opposite Temple', swatchHex: '#64748B', use: 'Registrar office & administration', zone: 'admin' },
  { id: 'anasuya', name: 'Anasuya, SO, SA', colorLabel: 'Dark green', swatchHex: '#15803D', use: 'Boys hostel blocks', zone: 'hostel' },
  { id: 'sv', name: 'SV (Vinaya)', colorLabel: 'Blue', swatchHex: '#2563EB', use: 'Boys hostel', zone: 'hostel' },
  { id: 'gnana-vihar', name: 'Gnana Vihar', colorLabel: 'Unmarked', swatchHex: '#B45309', use: 'CUB Bank, Orders collection, Dean office (First Floor)', zone: 'admin' },
  { id: 'cricket-ground', name: 'Cricket Ground', colorLabel: 'Unmarked', swatchHex: '#16A34A', use: 'Freshers orientation area & cricket', zone: 'landmark' },
  { id: 'nmv', name: 'NMV (Nirman Vihar)', colorLabel: 'Unmarked', swatchHex: '#3B82F6', use: 'Civil Engineering', zone: 'academic' },
  { id: 'vidya-vihar', name: 'Vidya Vihar', colorLabel: 'Unmarked', swatchHex: '#3B82F6', use: 'School of Education', zone: 'academic' },
  { id: 'old-canopy', name: 'Old Canopy', colorLabel: 'Unmarked', swatchHex: '#0D9488', use: 'Campus canopy hangout / dining landmark', zone: 'life' },
  { id: 'sac', name: 'SAC (Student Activity Centre)', colorLabel: 'White', swatchHex: '#E2E8F0', use: 'Boys weekday lunch mess + Gym upstairs + Sports equipment', zone: 'life' },
  { id: 'jvc-jnc', name: 'JVC / JNC (Jiva / Jana Chaitanya)', colorLabel: 'Unmarked', swatchHex: '#3B82F6', use: 'Biotechnology & Chemical Engineering', zone: 'academic' },
  { id: 'vignana-vihar', name: 'Vignana Vihar', colorLabel: 'Black', swatchHex: '#1E293B', use: 'Gurunath Stores, Abirami Xerox, Medical Clinic & Post Office', zone: 'admin' },
  { id: 'southern-canopy', name: 'Southern Canopy', colorLabel: 'Above Football field', swatchHex: '#0D9488', use: 'Food & drinks (Shanmuga Mess)', zone: 'life' },
  { id: 'chitt-vihar', name: 'Chitt Vihar', colorLabel: 'Unmarked', swatchHex: '#3B82F6', use: 'School of Management', zone: 'academic' },
  { id: 'football-field', name: 'Football Field', colorLabel: 'Unmarked', swatchHex: '#16A34A', use: 'Outdoor sports field', zone: 'landmark' },
  { id: 'vv', name: 'VV (Vidyut Vihar)', colorLabel: 'Unmarked', swatchHex: '#3B82F6', use: 'Electrical & Electronics Engineering', zone: 'academic' },
  { id: 'krishna-canteen', name: 'Krishna Canteen', colorLabel: 'Between VV & Yellow', swatchHex: '#CA8A04', use: 'Popular canteen located near VV and VKJ', zone: 'life' },
  { id: 'tifac-core', name: 'TIFAC Core', colorLabel: 'Unmarked', swatchHex: '#4F46E5', use: 'Hostel Wi-Fi registration & former SoC block', zone: 'research' },
  { id: 'soc', name: 'SoC', colorLabel: 'Cyan', swatchHex: '#06B6D4', use: 'School of Computing', zone: 'academic' },
  { id: 'library', name: 'Saraswati Sadan (Library)', colorLabel: 'Above / Brown', swatchHex: '#92400E', use: 'Central Library between SoC and LTC', zone: 'research' },
  { id: 'ltc', name: 'LTC', colorLabel: 'Brown', swatchHex: '#78350F', use: 'Computer Science classrooms', zone: 'academic' },
  { id: 'vkj', name: 'VKJ (Viswakarma Joth)', colorLabel: 'Yellow', swatchHex: '#EAB308', use: 'Mechanical Engineering & 1st-year classes', zone: 'academic' },
  { id: 'sashe', name: 'SASHE', colorLabel: 'Between Maruti & Brown', swatchHex: '#B45309', use: 'Humanities & 1st-year classes', zone: 'academic' },
  { id: 'tdc', name: 'TDC (Technology Development Centre)', colorLabel: 'Between Cyan & Purple', swatchHex: '#A855F7', use: 'Technology Development Center', zone: 'research' },
  { id: 'mega-mess', name: 'Mega Mess', colorLabel: 'Purple', swatchHex: '#7E22CE', use: 'Annex Girls hostel dining', zone: 'life' },
  { id: 'mega-hostel', name: 'Mega Hostel', colorLabel: 'Pink', swatchHex: '#EC4899', use: 'Girls hostel', zone: 'hostel' },
  { id: 'ask', name: 'Anusandhan Kendra (ASK 1, 2, 3, 4)', colorLabel: 'Light green', swatchHex: '#4ADE80', use: 'Dedicated research facilities & labs', zone: 'research' },
  { id: 'sps-rlv', name: 'SPS / RLV', colorLabel: 'Pale yellow', swatchHex: '#FEF08A', use: 'First-year girls hostels', zone: 'hostel' },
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
