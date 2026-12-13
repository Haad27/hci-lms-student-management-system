export type NavRoute =
  | 'dashboard'
  | 'courses'
  | 'timetable'
  | 'attendance'
  | 'grades'
  | 'assignments'
  | 'announcements'
  | 'settings';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  instructor: string;
  email: string;
  description: string;
  schedule: string;
  resources: string[];
}

export interface TimetableEntry {
  id: string;
  day: DayOfWeek;
  time: string;
  courseCode: string;
  courseTitle: string;
  room: string;
}

export interface AttendanceRecord {
  courseCode: string;
  courseTitle: string;
  attended: number;
  total: number;
}

export interface GradeRecord {
  courseCode: string;
  courseTitle: string;
  assessment: string;
  obtained: number;
  total: number;
  grade: string;
}

export type AssignmentStatus = 'pending' | 'submitted' | 'graded';

export interface Assignment {
  id: string;
  courseCode: string;
  title: string;
  dueDate: string;
  status: AssignmentStatus;
  instructions: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Academic' | 'Exam' | 'Campus';
  date: string;
  body: string;
}

export interface SubmissionRecord {
  submittedAt: string;
  fileName?: string;
  submissionLink?: string;
  note?: string;
}

export interface CatalogCourse {
  id: string;
  code: string;
  title: string;
  credits: number;
  instructor: string;
  schedule: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  time: string;
  room: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  department: string;
  semester: string;
  emailAlerts: boolean;
  deadlineReminders: boolean;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
