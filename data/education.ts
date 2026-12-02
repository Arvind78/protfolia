export interface EducationEntry {
  id: string;
  index: string;
  credential: string;
  institution: string;
  period: string;
  location: string;
  category: "Training" | "Diploma & Degree" | "Instruction";
  detail: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: "fullstack-training",
    index: "01",
    credential: "Full-Stack Web Development Training",
    institution: "Newton School & Internshala",
    period: "2022 – 2023",
    location: "Remote",
    category: "Training",
    detail:
      "Intensive full-stack engineering training spanning algorithms, modular frontend architecture, backend APIs, and production delivery.",
  },
  {
    id: "computer-instructor",
    index: "02",
    credential: "Computer Instructor",
    institution: "Rukhmin Dreams Computer Education Institute",
    period: "2021 – 2022",
    location: "Uttar Pradesh, India",
    category: "Instruction",
    detail:
      "Instructed students in core computing fundamentals, programming logic, and practical software skills prior to transitioning into production software engineering.",
  },
  {
    id: "pgdca-ba",
    index: "03",
    credential: "Post Graduate Diploma in Computer Applications (PGDCA) | B.A.",
    institution: "EMAX India | Bundelkhand University",
    period: "2018 – 2021",
    location: "Uttar Pradesh, India",
    category: "Diploma & Degree",
    detail:
      "Completed undergraduate degree at Bundelkhand University alongside formal PGDCA technical computer applications training through EMAX India.",
  },
];
