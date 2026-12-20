/**
 * Everything the school may want to change lives in this file.
 * Empty values ("") are handled: the page hides them or shows "To be added".
 *
 * The notices, facilities, subjects, departments and photos below are EXAMPLES
 * written for the design. Confirm each one with the school before going live.
 */
import type { IconName } from "@/components/Icon";
import type { SubjectName } from "@/components/SubjectBadge";

export const school = {
  name: "R N Public School",
  nameHindi: "आर एन पब्लिक स्कूल, बोरिंग रोड, पटना",
  classes: "Nursery to Class 10",
  locality: "Boring Road, Patna",
  address: "Boring Road, Patna, Bihar",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Boring+Road+Patna+Bihar",

  /** Shown in the top bar and in Contact, e.g. "+91 612 000 0000" */
  phone: "",
  /** Digits only, with country code, e.g. "91XXXXXXXXXX" */
  whatsapp: "",
  email: "",
  /** e.g. "Monday to Saturday, 8 am to 2 pm" */
  officeHours: "",
  /** Board affiliation number, shown in the top bar */
  affiliationNumber: "",
};

/** Fill in `message` and the About section becomes the Principal's message. */
export const principal = {
  name: "",
  message: "",
  photo: "",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Academics", href: "#academics" },
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Notices", href: "#notices" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const stats: { icon: IconName; value: string; label: string }[] = [
  { icon: "people", value: "300", label: "students, approximately" },
  { icon: "cap", value: "13", label: "class levels, Nursery to 10" },
  { icon: "steps", value: "4", label: "stages of learning" },
  { icon: "heart", value: "23", label: "children per level, on average" },
];

export type PhotoCard = {
  photo: string;
  tag: string;
  title: string;
  text?: string;
};

export const facilities: PhotoCard[] = [
  {
    photo: "/images/classroom.jpg",
    tag: "Study",
    title: "Classrooms",
    text: "Furniture and teaching aids suited to each age group.",
  },
  {
    photo: "/images/library.jpg",
    tag: "Reading",
    title: "Library",
    text: "Storybooks, reference books and reading periods.",
  },
  {
    photo: "/images/science-laboratory.jpg",
    tag: "Science",
    title: "Science laboratory",
    text: "Experiments for middle and secondary classes.",
  },
  {
    photo: "/images/yoga.jpg",
    tag: "Sports",
    title: "Play area",
    text: "Space for assembly, yoga, games and sports practice.",
  },
];

export const otherFacilities: {
  icon: IconName;
  title: string;
  text: string;
}[] = [
  { icon: "computer", title: "Computer room", text: "Supervised practicals" },
  { icon: "water", title: "Drinking water", text: "Separate washrooms" },
  { icon: "firstAid", title: "First aid", text: "Basic care at school" },
  { icon: "bus", title: "Transport", text: "Pick-up and drop" },
];

export const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "book",
    title: "Clear concepts",
    text: "Lessons begin with understanding. Students read, ask questions and explain ideas in their own words.",
  },
  {
    icon: "flask",
    title: "Learning by doing",
    text: "Activities, projects and practical work help students use what they study.",
  },
  {
    icon: "heart",
    title: "Values and confidence",
    text: "Assembly, sports, art and group work build discipline, kindness and self-belief.",
  },
];

export const courses = [
  {
    stage: "Pre-primary",
    classes: "Nursery, LKG, UKG",
    text: "Early language, number sense and social skills through guided activity.",
    subjects: [
      "Hindi and English readiness",
      "Numbers and shapes",
      "Rhymes, art and play",
    ],
  },
  {
    stage: "Primary",
    classes: "Classes 1 to 5",
    text: "Secure reading, writing and arithmetic, with curiosity about the world nearby.",
    subjects: [
      "Hindi and English",
      "Mathematics",
      "Environmental studies",
      "Art and games",
    ],
  },
  {
    stage: "Middle",
    classes: "Classes 6 to 8",
    text: "Subject teaching begins, with practical and project work.",
    subjects: [
      "Languages",
      "Mathematics",
      "Science",
      "Social science",
      "Computer studies",
    ],
  },
  {
    stage: "Secondary",
    classes: "Classes 9 and 10",
    text: "Structured preparation for the Class 10 board examination.",
    subjects: [
      "English and Hindi",
      "Mathematics",
      "Science",
      "Social science",
      "Revision and practice tests",
    ],
  },
];

/** Add `name` and `photo` ("/images/teachers/…") to show a real teacher. */
export const faculty: {
  role: string;
  classes: string;
  symbol: SubjectName;
  name?: string;
  photo?: string;
}[] = [
  { role: "Principal", classes: "Leads the school", symbol: "principal" },
  { role: "Pre-primary", classes: "Nursery, LKG, UKG", symbol: "blocks" },
  { role: "Primary", classes: "Classes 1 to 5", symbol: "book" },
  { role: "English", classes: "Classes 6 to 10", symbol: "english" },
  { role: "Mathematics", classes: "Classes 6 to 10", symbol: "maths" },
  { role: "Science", classes: "Classes 6 to 10", symbol: "science" },
  { role: "Hindi and Sanskrit", classes: "Classes 6 to 10", symbol: "hindi" },
  { role: "Social science", classes: "Classes 6 to 10", symbol: "globe" },
  { role: "Computer studies", classes: "Classes 6 to 10", symbol: "computer" },
];

export type Notice = {
  /** YYYY-MM-DD */
  date: string;
  /** "Events" go in the Events panel, everything else in School notices */
  kind: "Admissions" | "Holidays" | "Meetings" | "Exams" | "Events";
  title: string;
  text: string;
};

export const notices: Notice[] = [
  {
    date: "2026-12-19",
    kind: "Admissions",
    title: "Admission enquiries open for 2027–28",
    text: "Nursery to Class 10. Submit the enquiry form and the office will contact you.",
  },
  {
    date: "2026-12-25",
    kind: "Holidays",
    title: "School closed for Christmas",
    text: "Classes resume on the next working day.",
  },
  {
    date: "2027-01-09",
    kind: "Meetings",
    title: "Parent-teacher meeting",
    text: "Please bring the school diary and the latest report card.",
  },
  {
    date: "2027-01-26",
    kind: "Events",
    title: "Republic Day programme",
    text: "Flag hoisting, songs and speeches by students. Parents are welcome.",
  },
  {
    date: "2027-01-29",
    kind: "Events",
    title: "Annual sports day",
    text: "Students should come in sports uniform with a water bottle.",
  },
];

export const gallery: PhotoCard[] = [
  {
    photo: "/images/primary-class.jpg",
    tag: "Classroom",
    title: "Primary class",
  },
  {
    photo: "/images/student-at-blackboard.jpg",
    tag: "Learning",
    title: "At the blackboard",
  },
  {
    photo: "/images/students-waving.jpg",
    tag: "Friends",
    title: "Together at school",
  },
  {
    photo: "/images/student-with-book.jpg",
    tag: "Reading",
    title: "Reading time",
  },
  {
    photo: "/images/student-smiling.jpg",
    tag: "Students",
    title: "Happy to learn",
  },
];

export const admissionDocuments = [
  "Birth certificate of the child",
  "Passport-size photographs",
  "Latest report card, if changing school",
  "Transfer certificate, if changing school",
];
