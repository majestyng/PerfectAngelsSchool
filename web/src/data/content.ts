export interface Campus {
  name: string;
  shortName: string;
  logo: string;
  address: string;
  phones: string[];
  founded: number;
  facebook: string;
  tiktok: string;
}

export const EMAIL = "info@perfectangelsschool.com.ng";
export const OFFICE_HOURS = "7:00am to 6:00pm";

export const NURSERY_PRIMARY: Campus = {
  name: "Perfect Angels Nursery & Primary School",
  shortName: "Nursery & Primary",
  logo: "/assets/pas-nursery-primary-logo.jpg",
  address:
    "12, Moses Emeya Close, Off Social Club Road, New Oko Oba, Abule Egba, Lagos.",
  phones: ["07062548523", "08069404854", "07010229137"],
  founded: 2014,
  facebook: "",
  tiktok: "",
};

export const COLLEGE: Campus = {
  name: "Perfect Angels College",
  shortName: "College",
  logo: "/assets/pas-college-logo.jpg",
  address:
    "1-2 Jubril Alade Drive, Nureni Yussuf Compound, Kola, Alagbado, Lagos.",
  phones: ["09161818931", "09164446866", "09075579967"],
  founded: 2022,
  facebook: "",
  tiktok: "",
};

export const ANTHEM_IMAGE = "/assets/pas-anthem.jpg";

export const ANTHEM: { label: string; lines: string[] }[] = [
  {
    label: "Verse 1",
    lines: [
      "Working hard, day after day",
      "You’ll do well if you show that you care",
      "Try your best, you’ll pass the test",
      "Angels will help you get there",
    ],
  },
  {
    label: "Chorus",
    lines: [
      "Dream, believe, achieve and succeed together",
      "Dream, believe, achieve and succeed",
      "Dream, believe, achieve and succeed together",
      "We know we can succeed.",
    ],
  },
  {
    label: "Verse 2",
    lines: [
      "Learning new things throughout the year",
      "Knowledge that you can share",
      "Learning life, that’s what we do",
      "Angels will help get you there.",
    ],
  },
  {
    label: "Closing",
    lines: [
      "Oh Perfect Angels School,",
      "We are proud to be your students",
      "We promise to do our best,",
      "To help the school to grow,",
      "God bless our school,",
      "God bless our school",
      "Our school where vision grows",
      "We promise to be our best",
    ],
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [];

export interface Announcement {
  date: string;
  text: string;
}

export const ANNOUNCEMENTS: Announcement[] = [];

export function mapsSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function whatsappUrl(phone: string): string {
  return `https://wa.me/234${phone.replace(/^0/, "")}`;
}

export const COPYRIGHT: Record<"nursery-primary" | "college" | "general", string> = {
  "nursery-primary": "© Since 2014, Perfect Angels Schools. All rights reserved.",
  college: "© Since 2022, Perfect Angels Schools. All rights reserved.",
  general: "© Perfect Angels Schools. All rights reserved.",
};

export type SchoolKey = "nursery-primary" | "college";

export interface School {
  key: SchoolKey;
  campus: Campus;
  menu: { to: string; label: string; end?: boolean }[];
}

function schoolMenu(base: string): School["menu"] {
  return [
    { to: base, label: "Our school", end: true },
    { to: `${base}#anthem`, label: "School anthem" },
    { to: "/admissions", label: "Admissions" },
    { to: "/academics", label: "Academics" },
    { to: "/parents", label: "Parents" },
  ];
}

const SCHOOLS: School[] = [
  { key: "nursery-primary", campus: NURSERY_PRIMARY, menu: schoolMenu("/nursery-primary") },
  { key: "college", campus: COLLEGE, menu: schoolMenu("/college") },
];

export function schoolFor(pathname: string): School | null {
  return (
    SCHOOLS.find(
      (s) => pathname === `/${s.key}` || pathname.startsWith(`/${s.key}/`),
    ) ?? null
  );
}

export function copyrightFor(pathname: string): string {
  return COPYRIGHT[schoolFor(pathname)?.key ?? "general"];
}

export const PILLARS = [
  {
    title: "Excellence in learning",
    text: "High-quality teaching, high expectations and strong support for every child.",
  },
  {
    title: "Character for life",
    text: "Kindness, integrity and resilience shaped in every lesson and every day.",
  },
  {
    title: "Leadership for the future",
    text: "Learners prepared to thrive, lead and serve in a changing, global world.",
  },
];

export const SUBNAV = [
  { to: "/about", label: "About us" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/student-life", label: "Student life" },
  { to: "/parents", label: "Parents" },
  { to: "/staff", label: "Staff" },
  { to: "/media", label: "Media & resources" },
  { to: "/portal", label: "Student portal" },
];
