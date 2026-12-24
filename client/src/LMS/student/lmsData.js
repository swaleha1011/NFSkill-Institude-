export const studentCourses = [
  { id: "react-frontend", title: "Frontend Development (React)" },
  { id: "js-essentials", title: "JavaScript & Vite Lab" },
  { id: "ui-bootstrap", title: "Responsive UI & Bootstrap" },
];

export const initialAttendanceRecords = [
  {
    id: 1,
    courseId: "react-frontend",
    course: "Frontend Development (React)",
    date: "2026-12-18",
    status: "Present",
  },
  {
    id: 2,
    courseId: "js-essentials",
    course: "JavaScript & Vite Lab",
    date: "2026-12-20",
    status: "Present",
  },
  {
    id: 3,
    courseId: "ui-bootstrap",
    course: "Responsive UI & Bootstrap",
    date: "2026-12-21",
    status: "Absent",
  },
  {
    id: 4,
    courseId: "react-frontend",
    course: "Frontend Development (React)",
    date: "2026-12-22",
    status: "Present",
  },
];

export const initialAssignmentRecords = [
  {
    id: 1,
    courseId: "react-frontend",
    title: "React Student Management System (Lab 5)",
    course: "Frontend Development (React)",
    dueDate: "2026-12-28",
    status: "Pending",
    submissionLink: "",
  },
  {
    id: 2,
    courseId: "js-essentials",
    title: "Weather / API Dashboard Integration",
    course: "JavaScript & Vite Lab",
    dueDate: "2026-12-20",
    status: "Submitted",
    submissionLink: "https://github.com/example/weather-dashboard",
  },
];