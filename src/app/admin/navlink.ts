// constants/navLinks.ts

export type NavLink = {
  title: string;
  href: string;
  children?: NavLink[];
};

export const NAVLINKS: NavLink[] = [
  {
    title: "Admissions",
    href: "#",
    children: [
      {
        title: "Add Student",
        href: "/admin/admissions/add-student",
      },
      {
        title: "Add Faculty",
        href: "/admin/admissions/add-faculty",
      },
    ],
  },
  {
    title: "Exam Department",
    href: "/admin/exam-department",
  },
  {
    title: "Fees Department",
    href: "/admin/fees-department",
  },
  {
    title: "Reports",
    href: "/admin/reports",
  },
  {
    title: "Settings",
    href: "/admin/settings",
  },
];
