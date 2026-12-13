import {
  Announcement,
  Assignment,
  AttendanceRecord,
  CatalogCourse,
  Course,
  GradeRecord,
  StudentProfile,
  TimetableEntry,
} from '../types/portal';

export const MAX_CREDIT_HOURS = 18;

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

export const COURSE_CATALOG: CatalogCourse[] = [
  {
    ...DEMO_COURSES[0],
    timetableSlots: [
      { day: 'Mon', time: '09:00 – 10:15', room: 'Room A-204' },
      { day: 'Wed', time: '09:00 – 10:15', room: 'Room A-204' },
    ],
  },
  {
    ...DEMO_COURSES[1],
    timetableSlots: [
      { day: 'Tue', time: '10:30 – 11:45', room: 'Room C-301' },
      { day: 'Thu', time: '10:30 – 11:45', room: 'Room C-301' },
    ],
  },
  {
    ...DEMO_COURSES[2],
    timetableSlots: [
      { day: 'Mon', time: '11:30 – 12:45', room: 'Lab B-102' },
      { day: 'Wed', time: '11:30 – 12:45', room: 'Lab B-102' },
    ],
  },
  {
    ...DEMO_COURSES[3],
    timetableSlots: [{ day: 'Fri', time: '09:30 – 11:30', room: 'Room D-105' }],
  },
  {
    id: 'c5',
    code: 'CS361',
    title: 'Artificial Intelligence',
    credits: 3,
    instructor: 'Dr. Kamran Malik',
    email: 'kamran.malik@giki.edu.pk',
    description: 'Search algorithms, heuristic planning, knowledge representation, and introductory machine learning.',
    schedule: 'Tue & Thu • 09:00 – 10:15',
    resources: ['AI Course Outline.pdf', 'A-Star Search Notes.pdf'],
    timetableSlots: [
      { day: 'Tue', time: '09:00 – 10:15', room: 'Room A-108' },
      { day: 'Thu', time: '09:00 – 10:15', room: 'Room A-108' },
    ],
  },
  {
    id: 'c6',
    code: 'CS382',
    title: 'Web Engineering',
    credits: 3,
    instructor: 'Ms. Hina Raza',
    email: 'hina.raza@giki.edu.pk',
    description: 'Modern component architecture, REST APIs, state management, and web accessibility standards.',
    schedule: 'Tue & Thu • 14:00 – 15:15',
    resources: ['React Architecture Guide.pdf', 'WCAG 2.2 Checklist.pdf'],
    timetableSlots: [
      { day: 'Tue', time: '14:00 – 15:15', room: 'Lab B-201' },
      { day: 'Thu', time: '14:00 – 15:15', room: 'Lab B-201' },
    ],
  },
  {
    id: 'c7',
    code: 'CS391',
    title: 'Entrepreneurship & Tech Ventures',
    credits: 2,
    instructor: 'Mr. Tariq Javed',
    email: 'tariq.javed@giki.edu.pk',
    description: 'Business model design, customer discovery, financial basics, and startup pitching for engineers.',
    schedule: 'Fri • 14:00 – 16:00',
    resources: ['Business Model Canvas.pdf', 'Pitch Deck Guide.pptx'],
    timetableSlots: [{ day: 'Fri', time: '14:00 – 16:00', room: 'Room D-201' }],
  },
];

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
    assignedAt: '2026-12-01T09:00:00',
    dueDate: '2026-12-16T23:59:00',
    status: 'pending',
    instructions: 'Conduct usability testing with 3–5 student participants and document key observations and improvements.',
  },
  {
    id: 'a2',
    courseCode: 'CS311',
    title: 'Normalization & SQL Queries Lab',
    assignedAt: '2026-12-02T10:30:00',
    dueDate: '2026-12-11T23:59:00', // Past due: demonstrates the Submit Late option immediately
    status: 'pending',
    instructions: 'Normalize the sample university schema to 3NF and write 10 SQL queries for reporting.',
  },
  {
    id: 'a3',
    courseCode: 'CS340',
    title: 'CPU Scheduling Simulation',
    assignedAt: '2026-12-05T11:30:00',
    dueDate: '2026-12-20T17:00:00',
    status: 'pending',
    instructions: 'Implement Round-Robin and Shortest-Job-First scheduling in C and compare average waiting times.',
  },
  {
    id: 'a4',
    courseCode: 'MG210',
    title: 'Project Abstract Revision',
    assignedAt: '2026-12-01T09:30:00',
    dueDate: '2026-12-10T23:59:00',
    status: 'submitted',
    instructions: 'Submit a 250-word revised abstract following IEEE formatting guidelines.',
    submission: {
      submittedAt: 'Dec 9, 2026, 4:15 PM',
      isLate: false,
      fileName: 'MG210_Abstract_Revision.pdf',
      note: 'Revised to follow IEEE two-column abstract limits.',
    },
  },
  {
    id: 'a5',
    courseCode: 'CS372',
    title: 'Low-Fidelity Wireframe Sketch',
    assignedAt: '2026-11-24T09:00:00',
    dueDate: '2026-12-04T23:59:00',
    status: 'graded',
    instructions: 'Create clean wireframes for the student dashboard, timetable, and assignments screens.',
    submission: {
      submittedAt: 'Dec 3, 2026, 8:42 PM',
      isLate: false,
      fileName: 'CS372_Wireframes_v1.pdf',
    },
  },
];

export const DEMO_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'n1',
    title: 'Final Exam Schedule Published',
    category: 'Exam',
    date: '2026-12-12',
    body: 'The Fall 2026 final examination timetable has been posted by the Examination Office. Please verify your course rooms and timings.',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'n2',
    title: 'HCI Project Prototype Submission',
    category: 'Academic',
    date: '2026-12-11',
    body: 'All CS372 groups must submit their interactive prototype and usability testing report by 14 December 2026.',
    isRead: false,
    isBookmarked: true,
  },
  {
    id: 'n3',
    title: 'Library Extended Hours During Finals',
    category: 'Campus',
    date: '2026-12-09',
    body: 'The Central Library will remain open until 11:00 PM on weekdays starting next Monday to support exam preparation.',
    isRead: true,
    isBookmarked: false,
  },
  {
    id: 'n4',
    title: 'Database Lab Makeup Session',
    category: 'Academic',
    date: '2026-12-07',
    body: 'Students who missed Lab 4 may attend the makeup session on Friday at 2:00 PM in Lab B-102.',
    isRead: true,
    isBookmarked: false,
  },
];
