export interface Campus {
  name: string;
  shortName: string;
  logo: string;
  address: string;
  phones: string[];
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
};

export const COLLEGE: Campus = {
  name: "Perfect Angels College",
  shortName: "College",
  logo: "/assets/pas-college-logo.jpg",
  address:
    "1-2 Jubril Alade Drive, Nureni Yussuf Compound, Kola, Alagbado, Lagos.",
  phones: ["09161818931", "09164446866", "09075579967"],
};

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
