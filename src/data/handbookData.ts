export interface ChapterMeta {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail?: string;
  category: 'documents' | 'bed-room' | 'bath-health' | 'utensils' | 'stationery';
  essential?: boolean;
}

export interface ReferenceImage {
  id: string;
  title: string;
  caption: string;
  src: string;
  category: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'before-arrival',
    number: '01',
    shortTitle: 'Before arrival',
    title: 'Before you arrive',
    subtitle: 'Reopening schedule, mandatory admission documents, and an interactive packing checklist.',
  },
  {
    id: 'hostel-rules',
    number: '02',
    shortTitle: 'Hostels & rules',
    title: 'Hostel life, outings & daily rules',
    subtitle: 'Room allotment, laundry and milk schedules, biometric attendance, dress code, and leave protocols.',
  },
  {
    id: 'campus-map',
    number: '03',
    shortTitle: 'Campus & IDs',
    title: 'Campus directory & ID card guide',
    subtitle: '2026 4K labeled campus & Vinaya Hostel map, searchable alphabetical directory, and all seven ID lanyard codes.',
  },
  {
    id: 'academics',
    number: '04',
    shortTitle: 'Academics & GPA',
    title: 'Academics, labs, grading & attendance',
    subtitle: 'Class hours, 1st-sem subjects table, Khaki lab uniforms, CIA structure, SGPA calculator, and the 75% per-course attendance rule.',
  },
  {
    id: 'portals-banking',
    number: '05',
    shortTitle: 'Portals & CUB',
    title: 'Digital ecosystem, portals & CUB banking',
    subtitle: 'Laptop and phone policies, study repositories, SWI, college email, ABC ID, and City Union Bank activation.',
  },
  {
    id: 'mess-sports',
    number: '06',
    shortTitle: 'Mess, gym & Wi-Fi',
    title: 'Dining, recreation & campus infrastructure',
    subtitle: 'Mess timings and strict dining rules, SAC gym and sports hours, campus commute, and TIFAC Wi-Fi setup.',
  },
  {
    id: 'culture-growth',
    number: '07',
    shortTitle: 'Culture & advice',
    title: 'Research, fests, culture & senior advice',
    subtitle: 'ASK labs and internships, Minor & ACRS, Kuruksastra, SASTRA TBI, lost-and-found etiquette, and parting notes.',
  },
];

export const REPO_LINKS = {
  repo: 'https://github.com/lonepo/SASTRA101',
  siteRepo: 'https://github.com/nidhishv31-cpu/SASTRA101',
  siteIssues: 'https://github.com/nidhishv31-cpu/SASTRA101/issues',
  academicCalendar: 'https://sastra.edu/academics/calendar.html',
  hostelDrive: 'https://drive.google.com/drive/folders/1YpSbW1fef9WzPVUxEqL5DvI7qy78vXO1?usp=sharing',
  swi: 'https://webstream.sastra.edu/sastrapwi/',
  locate: 'https://locate.sastra.edu/',
  campusMap3d: 'https://sas.sastra.edu/3dcampusmap/',
  sastra4you: 'https://sastra4you.pythonanywhere.com/',
  materialHub: 'https://sastranet.sastra.edu/materialhub',
  abcGuide: 'https://www.abc.gov.in/assets/resources/Step_by_Step_Guide_ABCID_Students.pdf',
  sastraTbi: 'https://sastratbi.in',
};

export interface StudentApp {
  id: string;
  name: string;
  description: string;
  category: 'official' | 'student';
  badge?: string;
  androidUrl: string;
  iosUrl?: string;
}

export const STUDENT_APPS: StudentApp[] = [
  {
    id: 'student-portal',
    name: 'SASTRA Student Portal',
    description: 'Official SASTRA student portal app for mobile access to academics, attendance, and updates.',
    category: 'official',
    badge: 'Official',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sastra.studentportal',
    iosUrl: 'https://apps.apple.com/in/app/sastra-student-portal/id6758596646',
  },
  {
    id: 'sastranet',
    name: 'sastranet',
    description: 'Feature-rich campus companion app for schedules, materials, and student utilities — also hosts Material Hub.',
    category: 'student',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.ahmedbaari.sastranet',
    iosUrl: 'https://apps.apple.com/in/app/sastranet/id6759800600',
  },
  {
    id: 'unify',
    name: 'Unify',
    description: 'Community-built SASTRA utility app bringing everyday student tools together in one place.',
    category: 'student',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sastra.sastrax',
    iosUrl: 'https://apps.apple.com/in/app/unify-sastra/id6762518214',
  },
  {
    id: 'studentverse',
    name: 'Studentverse',
    description: 'Student utility app for day-to-day campus tracking and resources.',
    category: 'student',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.dcs.homeversity',
  },
  {
    id: 'sastra-home',
    name: 'Sastra Home',
    description: 'Lightweight Android app for browsing study materials and quick campus checks.',
    category: 'student',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sba.sastrahome',
  },
];

export interface SubjectRow {
  code: string;
  name: string;
  l: string;
  t: string;
  p: string;
  credits: string;
}

export const FIRST_SEM_SUBJECTS: SubjectRow[] = [
  { code: 'ENG140 / CSE111', name: 'Gen AI and Effective Communication / Fundamentals of AI', l: '2 / 2', t: '0 / 1', p: '0 / 0', credits: '2 / 3' },
  { code: 'MAT154', name: 'Calculus', l: '3', t: '1', p: '0', credits: '4' },
  { code: 'CSE101R01', name: 'Problem Solving and Programming in C', l: '3', t: '0', p: '2', credits: '4' },
  { code: 'PHY101R02 / CHY101R01', name: 'Engineering Physics / Engineering Chemistry', l: '3 / 3', t: '0 / 0', p: '2 / 2', credits: '4 / 4' },
  { code: 'EEE101R02 / EIE101R02', name: 'Basic Electrical Engineering / Basic Electronics Engineering', l: '2 / 2', t: '0 / 0', p: '2 / 2', credits: '3 / 3' },
  { code: 'MEC102 / CIV103', name: 'Introduction to Engineering Design / Engineering Graphics', l: '2 / 1', t: '0 / 0', p: '0 / 4', credits: '2 / 3' },
  { code: 'MEC103', name: 'Engineering Practice Laboratory', l: '0', t: '0', p: '2', credits: '1' },
];

export const FIRST_SEM_GROUPS = [
  {
    name: 'Group I',
    courses: 'Gen AI and Effective Communication, Engineering Physics, Basic Electrical Engineering, Introduction to Engineering Design, Engineering Practice Laboratory',
    pattern: '15L – 1T – 8P',
    credits: '20 Credits',
  },
  {
    name: 'Group II',
    courses: 'Fundamentals of AI, Engineering Chemistry, Basic Electronics Engineering, Engineering Graphics',
    pattern: '14L – 2T – 10P',
    credits: '21 Credits',
  },
];

export const REFERENCE_IMAGES: Record<string, ReferenceImage> = {
  boysHostel: {
    id: 'boysHostel',
    title: 'Boys Hostel — 3-in-1 Sharing Room',
    caption: 'Typical first-year boys hostel triple-sharing layout. Allotment is random between single and triple sharing.',
    src: 'https://github.com/user-attachments/assets/f7b2bc5c-5655-4f56-a979-d10a0eb586ff',
    category: 'Hostels',
  },
  girlsHostel: {
    id: 'girlsHostel',
    title: 'Girls Hostel — 4-in-1 Sharing (SPS / RLV)',
    caption: 'First-year girls hostel reference layout (choose 4-in-1 or 5-in-1 in SPS or RLV).',
    src: 'https://github.com/user-attachments/assets/49b087da-e0d9-4bbd-9593-d2db6adc8947',
    category: 'Hostels',
  },
  dressCode: {
    id: 'dressCode',
    title: 'Updated Campus Dress Code Reference',
    caption: 'Visual reference for class formals and campus attire expectations (people images in the repo are AI-generated).',
    src: 'https://github.com/user-attachments/assets/88f7a50b-b472-43dd-9766-b2e9b175427e',
    category: 'Rules',
  },
  campusMap: {
    id: 'campusMap',
    title: 'SASTRA Campus & Vinaya Hostel — 2026 4K Labeled Map',
    caption: '4K top-down overview covering all academic blocks, inside-campus & Vinaya hostels (Blocks 1–3 across NH 83), campus canteens, and Trichy / Thanjavur highway directions. Click to inspect and zoom.',
    src: '/maps/sastra-campus-4k-labeled.webp',
    category: 'Campus',
  },
  timetable: {
    id: 'timetable',
    title: 'Sample First-Year Timetable',
    caption: 'Classes run between 8:45 AM and 5:15 PM with an average of 6 instructional hours per day.',
    src: 'https://github.com/user-attachments/assets/1eca6ca7-d44f-4154-b6b2-0c7dca55f1c5',
    category: 'Academics',
  },
  firstSemSubjects: {
    id: 'firstSemSubjects',
    title: 'First Semester B.Tech Subjects',
    caption: 'Overview of core first-semester subjects and credit weightages.',
    src: 'https://github.com/user-attachments/assets/2acab82b-7c73-4144-b79e-aa66cd94278f',
    category: 'Academics',
  },
  boysKhaki: {
    id: 'boysKhaki',
    title: 'Boys Khaki Lab Uniform',
    caption: 'Compulsory for 2-hour Civil, Mechanical, Chemistry, Physics, Electrical, and Electronics labs — pair with black leather shoes.',
    src: 'https://github.com/user-attachments/assets/819f80ec-6600-4dec-93ff-49ebd9438420',
    category: 'Academics',
  },
  girlsKhaki: {
    id: 'girlsKhaki',
    title: 'Girls Khaki Lab Uniform',
    caption: 'Compulsory for 2-hour engineering and science labs — available from campus vendors at year start or stitched privately.',
    src: 'https://github.com/user-attachments/assets/baa836b9-6f60-45ee-9581-6718c15b0483',
    category: 'Academics',
  },
};

export const CHECKLIST_CATEGORIES = [
  { id: 'all', label: 'All items' },
  { id: 'documents', label: 'Documents' },
  { id: 'bed-room', label: 'Bed & room' },
  { id: 'bath-health', label: 'Bath & health' },
  { id: 'utensils', label: 'Utensils' },
  { id: 'stationery', label: 'Stationery & misc' },
] as const;

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Documents
  { id: 'doc-aadhaar', label: '3–4 photocopies of e-Aadhaar', detail: 'Keep extra copies handy; originals are collected at admission.', category: 'documents', essential: true },
  { id: 'doc-marks', label: 'Photocopies of 10th and 12th mark sheets', detail: 'Carry copies for day-to-day verification needs.', category: 'documents', essential: true },
  { id: 'doc-tc', label: 'Original Transfer Certificate (TC) + copies', detail: 'Keep multiple photocopies before submitting the original.', category: 'documents', essential: true },
  { id: 'doc-index', label: 'Index card printout', detail: 'Required as proof and later for TIFAC Wi-Fi registration.', category: 'documents', essential: true },
  { id: 'doc-photos', label: 'Passport-size photographs', detail: 'Always handy for hostel, bank, and club forms.', category: 'documents', essential: true },
  { id: 'doc-jee', label: 'JEE Scorecard', detail: 'Required if you attended JEE.', category: 'documents' },
  { id: 'doc-migration', label: 'Migration Certificate', detail: 'Bring if applicable to your board.', category: 'documents' },
  { id: 'doc-emis', label: 'EMIS Number', detail: 'Keep your Education Management Information System number ready.', category: 'documents', essential: true },

  // Bed & Room
  { id: 'bed-mattress', label: 'Bed / mattress (3 × 6 ft size)', detail: 'Can also be purchased locally outside campus or at Gurunath Stores.', category: 'bed-room', essential: true },
  { id: 'bed-linens', label: 'Pillow cover, bedspread, cot cover & cotton blankets', category: 'bed-room', essential: true },
  { id: 'bed-ext', label: 'Extension cord', detail: 'Rooms have only 2 plug points — essential for sharing.', category: 'bed-room', essential: true },
  { id: 'bed-hangers', label: 'Clothes hangers', detail: 'Helps clothes dry much faster in the hostel.', category: 'bed-room' },
  { id: 'bed-locks', label: '2–3 padlocks', detail: '1 large lock for the room door and 1 small lock for your cupboard.', category: 'bed-room', essential: true },

  // Bath & Health
  { id: 'bath-bucket', label: 'Bucket, mug & personal toiletries', detail: 'Can be bought inside the hostel or at Gurunath Stores.', category: 'bath-health', essential: true },
  { id: 'bath-textiles', label: 'Towels, clothes rope, waste cloth, kerchief, socks & doormat', category: 'bath-health' },
  { id: 'bath-laundry', label: 'Laundry bag', category: 'bath-health' },
  { id: 'bath-meds', label: 'Basic medicines: Paracetamol, Cetirizine, Odomos & Volini', detail: 'Essential first-aid kit for fever, allergies, mosquitoes, and sprains.', category: 'bath-health', essential: true },

  // Utensils
  { id: 'ut-mug', label: 'Coffee / milk mug', category: 'utensils' },
  { id: 'ut-plate', label: 'Bowl, plate set & spoon', category: 'utensils' },
  { id: 'ut-tiffin', label: 'Tiffin box (optional)', category: 'utensils' },

  // Stationery & Misc
  { id: 'st-calc', label: 'Casio fx-991MS scientific calculator', detail: 'Widely used for first-year engineering coursework and exams.', category: 'stationery', essential: true },
  { id: 'st-desk', label: 'Stapler & pins, pen stand, notebooks & pens', detail: 'Notebooks and lab records can also be bought at Gurunath & Vani Vihar.', category: 'stationery' },
  { id: 'st-personal', label: 'Tissue, nail cutter, soap box, tongue cleaner & wallet', category: 'stationery' },
  { id: 'st-clips', label: 'Cloth clips (at least 10)', category: 'stationery' },
];

export const PROVIDED_FURNITURE = ['Cot (3 × 6 ft)', 'Study chair', 'Study table', 'Cupboard'];

export const HOSTEL_MILK_SLOTS = [
  { label: 'Morning', time: '6:30 – 8:30 AM', note: 'Before morning classes' },
  { label: 'Evening', time: '5:30 – 6:30 PM', note: 'Post-class refreshment' },
  { label: 'Night', time: '9:00 PM – until empty', note: 'Arrive early — limited stock' },
];

export const LAUNDRY_OPTIONS = [
  {
    method: 'Washing machine',
    cost: '₹110 / wash',
    detail: 'Handles roughly up to 25 clothes per cycle.',
  },
  {
    method: 'Dhobi service',
    cost: '₹20 / cloth',
    detail: 'Includes both washing and ironing.',
  },
  {
    method: 'Self-wash',
    cost: 'Free',
    detail: 'Many students wash daily wear in the common restrooms.',
  },
];

export const MESS_TIMINGS = [
  { meal: 'Breakfast', time: '7:00 – 8:15 AM', venue: 'Designated hostel mess' },
  {
    meal: 'Lunch',
    time: '12:00 – 1:00 PM or 1:00 – 2:00 PM',
    venue: 'Based on your timetable · Working days: Boys at SAC · Girls in respective hostels',
  },
  { meal: 'Snacks', time: '4:30 – 5:00 PM', venue: 'Tea, coffee & light snacks' },
  { meal: 'Dinner', time: '7:00 – 8:15 PM', venue: 'Designated hostel mess' },
];

export const CUB_STEPS = [
  {
    step: 1,
    title: 'Collect your CUB welcome envelope',
    detail: 'If you do not already hold a City Union Bank account, one is issued to you with your Customer ID, Login Password, and Transaction Password inside the sealed envelope.',
  },
  {
    step: 2,
    title: 'Sign in to CUB Netbanking',
    detail: 'Use the provided Customer ID and initial Login Password to access your online banking portal.',
  },
  {
    step: 3,
    title: 'Change default passwords immediately',
    detail: 'Update both your Login Password and Transaction Password right after your first login.',
  },
  {
    step: 4,
    title: 'Activate ATM card & set PIN',
    detail: 'Visit a CUB ATM (available at Gnana Vihar on campus) to activate your debit card and configure your PIN.',
  },
];

export const GRADE_POINTS = [
  { grade: 'S', points: 10, label: 'S (10)' },
  { grade: 'A+', points: 9, label: 'A+ (9)' },
  { grade: 'A', points: 8, label: 'A (8)' },
  { grade: 'B', points: 7, label: 'B (7)' },
  { grade: 'C', points: 6, label: 'C (6)' },
  { grade: 'D', points: 5, label: 'D (5)' },
  { grade: 'F', points: 0, label: 'F (0)' },
];
