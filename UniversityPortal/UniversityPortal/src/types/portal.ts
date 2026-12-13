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

export interface CatalogCourse extends Course {
  timetableSlots: Array<{
    day: DayOfWeek;
    time: string;
    room: string;
  }>;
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

export interface SubmissionRecord {
  submittedAt: string;
  isLate: boolean;
  fileName?: string;
  submissionLink?: string;
  note?: string;
}

export interface Assignment {
  id: string;
  courseCode: string;
  title: string;
  assignedAt: string; // ISO date-time when assignment was given
  dueDate: string;    // ISO date-time deadline
  status: AssignmentStatus;
  instructions: string;
  submission?: SubmissionRecord;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Academic' | 'Exam' | 'Campus';
  date: string;
  body: string;
  isRead?: boolean;
  isBookmarked?: boolean;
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
