import {
  Announcement,
  Assignment,
  AttendanceRecord,
  Course,
  GradeRecord,
  StudentProfile,
  TimetableEntry,
} from '../types/portal';

export const DEMO_PROFILE: StudentProfile = {
  id: '2024-CS-042',
  name: 'Amina Tariq',
  email: 'amina.tariq@giki.edu.pk',
  department: 'Computer Science',
  semester: '5th Semester',
  emailAlerts: true,
  deadlineReminders: true,
};

export const DEMO_COURSES: Course[] = [
  {
    id: 'c1',
    code: 'CS372',
    title: 'Human-Computer Interaction',
    credits: 3,
    instructor: 'Dr. Salman Ashraf',
    email: 'salman.ashraf@giki.edu.pk',
    description: 'Principles of user-centered design, usability testing, and interactive prototyping.',
    schedule: 'Mon & Wed • 09:00 – 10:15',
    resources: ['Course Syllabus.pdf', 'Week 5: Nielsen Heuristics.pptx', 'Usability Test Template.docx'],
  },
  {
    id: 'c2',
    code: 'CS311',
    title: 'Database Systems',
    credits: 3,
    instructor: 'Prof. Nadia Karim',
    email: 'nadia.karim@giki.edu.pk',
    description: 'Relational data modeling, SQL queries, normalization, and transaction management.',
    schedule: 'Tue & Thu • 10:30 – 11:45',
    resources: ['SQL Reference Guide.pdf', 'ER Modeling Lab Sheet.pdf'],
  },
  {
    id: 'c3',
    code: 'CS340',
    title: 'Operating Systems',
    credits: 4,
    instructor: 'Dr. Bilal Ahmed',
    email: 'bilal.ahmed@giki.edu.pk',
    description: 'Process scheduling, concurrency, memory management, and file systems.',
    schedule: 'Mon & Wed • 11:30 – 12:45',
    resources: ['OS Lecture Notes.pdf', 'Pthreads Lab Manual.pdf'],
  },
  {
    id: 'c4',
    code: 'MG210',
    title: 'Technical Writing',
    credits: 2,
    instructor: 'Ms. Sara Mahmood',
    email: 'sara.mahmood@giki.edu.pk',
    description: 'Structured engineering reports, proposals, and clear professional communication.',
    schedule: 'Fri • 09:30 – 11:30',
    resources: ['Report Formatting Guide.pdf', 'Citation Examples.pdf'],
  },
];

import { CatalogCourse } from '../types/portal';

export const AVAILABLE_COURSE_CATALOG: CatalogCourse[] = [
  {
    id: 'cs361',
    code: 'CS361',
    title: 'Artificial Intelligence',
    credits: 3,
    instructor: 'Dr. Kamran Malik',
    schedule: 'Tue, Thu 09:00 AM',
    day: 'Tue',
    time: '09:00 - 10:30',
    room: 'LH-2',
  },
  {
    id: 'cs382',
    code: 'CS382',
    title: 'Web Engineering',
    credits: 3,
    instructor: 'Ms. Hina Raza',
    schedule: 'Thu 02:00 PM',
    day: 'Thu',
    time: '14:00 - 15:30',
    room: 'Lab-3',
  },
  {
    id: 'cs391',
    code: 'CS391',
    title: 'Entrepreneurship & Tech Ventures',
    credits: 2,
    instructor: 'Mr. Bilal Ahmed',
    schedule: 'Fri 10:00 AM',
    day: 'Fri',
    time: '10:00 - 12:00',
    room: 'LH-5',
  },
];

export const MAX_CREDIT_HOURS = 18;

export const DEMO_TIMETABLE: TimetableEntry[] = [
  { id: 't1', day: 'Mon', time: '09:00 – 10:15', courseCode: 'CS372', courseTitle: 'Human-Computer Interaction', room: 'Room A-204' },
  { id: 't2', day: 'Mon', time: '11:30 – 12:45', courseCode: 'CS340', courseTitle: 'Operating Systems', room: 'Lab B-102' },
  { id: 't3', day: 'Tue', time: '10:30 – 11:45', courseCode: 'CS311', courseTitle: 'Database Systems', room: 'Room C-301' },
  { id: 't4', day: 'Wed', time: '09:00 – 10:15', courseCode: 'CS372', courseTitle: 'Human-Computer Interaction', room: 'Room A-204' },
  { id: 't5', day: 'Wed', time: '11:30 – 12:45', courseCode: 'CS340', courseTitle: 'Operating Systems', room: 'Lab B-102' },
  { id: 't6', day: 'Thu', time: '10:30 – 11:45', courseCode: 'CS311', courseTitle: 'Database Systems', room: 'Room C-301' },
  { id: 't7', day: 'Fri', time: '09:30 – 11:30', courseCode: 'MG210', courseTitle: 'Technical Writing', room: 'Room D-105' },
];

export const DEMO_ATTENDANCE: AttendanceRecord[] = [
  { courseCode: 'CS372', courseTitle: 'Human-Computer Interaction', attended: 22, total: 24 },
  { courseCode: 'CS311', courseTitle: 'Database Systems', attended: 19, total: 24 },
  { courseCode: 'CS340', courseTitle: 'Operating Systems', attended: 16, total: 24 },
  { courseCode: 'MG210', courseTitle: 'Technical Writing', attended: 11, total: 12 },
];

export const DEMO_GRADES: GradeRecord[] = [
  { courseCode: 'CS372', courseTitle: 'Human-Computer Interaction', assessment: 'Midterm Exam', obtained: 26, total: 30, grade: 'A-' },
  { courseCode: 'CS311', courseTitle: 'Database Systems', assessment: 'Quiz 1 & 2', obtained: 17, total: 20, grade: 'A' },
  { courseCode: 'CS340', courseTitle: 'Operating Systems', assessment: 'Lab Assignment 1', obtained: 14, total: 20, grade: 'B' },
  { courseCode: 'MG210', courseTitle: 'Technical Writing', assessment: 'Proposal Draft', obtained: 18, total: 20, grade: 'A' },
];

export const DEMO_ASSIGNMENTS: Assignment[] = [
  {
    id: 'a1',
    courseCode: 'CS372',
    title: 'Portal Usability Evaluation Report',
    dueDate: '2026-12-16',
    status: 'pending',
    instructions: 'Conduct usability testing with 3–5 student participants and document key observations and improvements.',
  },
  {
    id: 'a2',
    courseCode: 'CS311',
    title: 'Normalization & SQL Queries Lab',
    dueDate: '2026-12-18',
    status: 'pending',
    instructions: 'Normalize the sample university schema to 3NF and write 10 SQL queries for reporting.',
  },
  {
    id: 'a3',
    courseCode: 'CS340',
    title: 'CPU Scheduling Simulation',
    dueDate: '2026-12-20',
    status: 'pending',
    instructions: 'Implement Round-Robin and Shortest-Job-First scheduling in C and compare average waiting times.',
  },
  {
    id: 'a4',
    courseCode: 'MG210',
    title: 'Project Abstract Revision',
    dueDate: '2026-12-10',
    status: 'submitted',
    instructions: 'Submit a 250-word revised abstract following IEEE formatting guidelines.',
  },
  {
    id: 'a5',
    courseCode: 'CS372',
    title: 'Low-Fidelity Wireframe Sketch',
    dueDate: '2026-12-04',
    status: 'graded',
    instructions: 'Create clean wireframes for the student dashboard, timetable, and assignments screens.',
  },
];

export const DEMO_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'n1',
    title: 'Final Exam Schedule Published',
    category: 'Exam',
    date: '2026-12-12',
    body: 'The Fall 2026 final examination timetable has been posted by the Examination Office. Please verify your course rooms and timings.',
  },
  {
    id: 'n2',
    title: 'HCI Project Prototype Submission',
    category: 'Academic',
    date: '2026-12-11',
    body: 'All CS372 groups must submit their interactive prototype and usability testing report by 14 December 2026.',
  },
  {
    id: 'n3',
    title: 'Library Extended Hours During Finals',
    category: 'Campus',
    date: '2026-12-09',
    body: 'The Central Library will remain open until 11:00 PM on weekdays starting next Monday to support exam preparation.',
  },
  {
    id: 'n4',
    title: 'Database Lab Makeup Session',
    category: 'Academic',
    date: '2026-12-07',
    body: 'Students who missed Lab 4 may attend the makeup session on Friday at 2:00 PM in Lab B-102.',
  },
];
