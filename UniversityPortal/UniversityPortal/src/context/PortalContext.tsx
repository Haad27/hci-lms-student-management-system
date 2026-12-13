import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Announcement,
  Assignment,
  AttendanceRecord,
  CatalogCourse,
  Course,
  GradeRecord,
  NavRoute,
  StudentProfile,
  SubmissionRecord,
  TimetableEntry,
  ToastMessage,
} from '../types/portal';
import {
  DEMO_ANNOUNCEMENTS,
  DEMO_ASSIGNMENTS,
  DEMO_ATTENDANCE,
  DEMO_COURSES,
  DEMO_GRADES,
  DEMO_PROFILE,
  DEMO_TIMETABLE,
  MAX_CREDIT_HOURS,
} from '../data/mockPortalData';

const STORAGE_KEY = 'portal-interactive-state-v3';

interface PersistedPortalState {
  profile: StudentProfile;
  courses: Course[];
  timetable: TimetableEntry[];
  attendance: AttendanceRecord[];
  assignments: Assignment[];
  announcements: Announcement[];
}

function loadSavedField<K extends keyof PersistedPortalState>(
  key: K,
  fallback: PersistedPortalState[K]
): PersistedPortalState[K] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedPortalState>;
    return parsed[key] !== undefined ? (parsed[key] as PersistedPortalState[K]) : fallback;
  } catch {
    return fallback;
  }
}

interface PortalContextValue {
  isLoggedIn: boolean;
  login: (name: string, password: string) => boolean;
  logout: () => void;
  activeRoute: NavRoute;
  setActiveRoute: (route: NavRoute) => void;
  profile: StudentProfile;
  updateProfile: (next: StudentProfile) => void;
  courses: Course[];
  enrollCourse: (course: CatalogCourse) => { ok: boolean; error?: string };
  dropCourse: (courseCode: string) => void;
  timetable: TimetableEntry[];
  attendance: AttendanceRecord[];
  grades: GradeRecord[];
  assignments: Assignment[];
  submitAssignment: (
    id: string,
    payload?: Omit<SubmissionRecord, 'submittedAt' | 'isLate'>
  ) => void;
  withdrawSubmission: (id: string) => void;
  announcements: Announcement[];
  markAnnouncementRead: (id: string) => void;
  toggleAnnouncementRead: (id: string) => void;
  toggleAnnouncementBookmark: (id: string) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const SESSION_LOGGED_IN_KEY = 'portal-session-logged-in';
const SESSION_ROUTE_KEY = 'portal-session-route';
const VALID_ROUTES: NavRoute[] = [
  'dashboard',
  'courses',
  'timetable',
  'attendance',
  'grades',
  'assignments',
  'announcements',
  'settings',
];

function getRouteFromPath(pathname: string): NavRoute | null {
  const segment = pathname.replace(/^\/+|\/+$/g, '').toLowerCase() as NavRoute;
  return VALID_ROUTES.includes(segment) ? segment : null;
}

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_LOGGED_IN_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [activeRoute, setActiveRouteState] = useState<NavRoute>(() => {
    const pathRoute = getRouteFromPath(window.location.pathname);
    if (pathRoute) return pathRoute;
    try {
      const saved = sessionStorage.getItem(SESSION_ROUTE_KEY) as NavRoute | null;
      return saved && VALID_ROUTES.includes(saved) ? saved : 'dashboard';
    } catch {
      return 'dashboard';
    }
  });

  const setActiveRoute = (route: NavRoute) => {
    setActiveRouteState(route);
    const targetPath = `/${route}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route }, '', targetPath);
    }
  };

  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadSavedField('profile', DEMO_PROFILE)
  );
  const [courses, setCourses] = useState<Course[]>(() =>
    loadSavedField('courses', DEMO_COURSES)
  );
  const [timetable, setTimetable] = useState<TimetableEntry[]>(() =>
    loadSavedField('timetable', DEMO_TIMETABLE)
  );
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() =>
    loadSavedField('attendance', DEMO_ATTENDANCE)
  );
  const [assignments, setAssignments] = useState<Assignment[]>(() =>
    loadSavedField('assignments', DEMO_ASSIGNMENTS)
  );
  const [announcements, setAnnouncements] = useState<Announcement[]>(() =>
    loadSavedField('announcements', DEMO_ANNOUNCEMENTS)
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('portal-dark-mode') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('portal-dark-mode', String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      const snapshot: PersistedPortalState = {
        profile,
        courses,
        timetable,
        attendance,
        assignments,
        announcements,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore storage errors
    }
  }, [profile, courses, timetable, attendance, assignments, announcements]);

  useEffect(() => {
    try {
      if (isLoggedIn) {
        sessionStorage.setItem(SESSION_ROUTE_KEY, activeRoute);
      }
    } catch {
      // ignore storage errors
    }
  }, [isLoggedIn, activeRoute]);

  useEffect(() => {
    const expectedPath = isLoggedIn ? `/${activeRoute}` : '/login';
    if (window.location.pathname !== expectedPath) {
      window.history.replaceState(isLoggedIn ? { route: activeRoute } : null, '', expectedPath);
    }

    const handlePopState = () => {
      if (!isLoggedIn) {
        if (window.location.pathname !== '/login') {
          window.history.replaceState(null, '', '/login');
        }
        return;
      }
      const nextRoute = getRouteFromPath(window.location.pathname);
      if (nextRoute) {
        setActiveRouteState(nextRoute);
      } else {
        setActiveRouteState('dashboard');
        window.history.replaceState({ route: 'dashboard' }, '', '/dashboard');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isLoggedIn, activeRoute]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismissToast(id), 4000);
  };

  const login = (name: string, password: string) => {
    if (name.trim().toLowerCase() !== 'ali' || password !== '1234') {
      return false;
    }
    try {
      sessionStorage.setItem(SESSION_LOGGED_IN_KEY, 'true');
      sessionStorage.setItem(SESSION_ROUTE_KEY, 'dashboard');
    } catch {
      // ignore storage errors
    }
    setIsLoggedIn(true);
    setActiveRouteState('dashboard');
    window.history.pushState({ route: 'dashboard' }, '', '/dashboard');
    addToast(`Welcome back, ${profile.name}`, 'success');
    return true;
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(SESSION_LOGGED_IN_KEY);
      sessionStorage.removeItem(SESSION_ROUTE_KEY);
    } catch {
      // ignore storage errors
    }
    setIsLoggedIn(false);
    setActiveRouteState('dashboard');
    window.history.pushState(null, '', '/login');
  };

  const submitAssignment = (
    id: string,
    payload?: Omit<SubmissionRecord, 'submittedAt' | 'isLate'>
  ) => {
    const now = new Date();
    const submittedAt = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

    const target = assignments.find((a) => a.id === id);
    const dueTime = target ? new Date(target.dueDate).getTime() : NaN;
    const isLate = !Number.isNaN(dueTime) && now.getTime() > dueTime;

    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'submitted',
              submission: {
                submittedAt,
                isLate,
                fileName: payload?.fileName,
                submissionLink: payload?.submissionLink,
                note: payload?.note,
              },
            }
          : a
      )
    );

    if (isLate) {
      addToast(`Late submission recorded on ${submittedAt}.`, 'info');
    } else {
      addToast(`Assignment submitted on ${submittedAt}.`, 'success');
    }
  };

  const withdrawSubmission = (id: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: 'pending', submission: undefined }
          : a
      )
    );
    addToast('Submission withdrawn. Assignment returned to pending.', 'info');
  };

  const enrollCourse = (course: CatalogCourse): { ok: boolean; error?: string } => {
    if (courses.some((c) => c.code === course.code)) {
      return { ok: false, error: `You are already enrolled in ${course.code}.` };
    }

    const currentCredits = courses.reduce((sum, c) => sum + c.credits, 0);
    if (currentCredits + course.credits > MAX_CREDIT_HOURS) {
      return {
        ok: false,
        error: `Adding ${course.code} (${course.credits} cr) exceeds the ${MAX_CREDIT_HOURS}-credit semester limit (current: ${currentCredits} cr). Drop a course first.`,
      };
    }

    const { timetableSlots, ...enrolledCourse } = course;
    setCourses((prev) => [...prev, enrolledCourse]);

    const newEntries: TimetableEntry[] = timetableSlots.map((slot, idx) => ({
      id: `tt-${course.code}-${idx}-${Date.now()}`,
      day: slot.day,
      time: slot.time,
      courseCode: course.code,
      courseTitle: course.title,
      room: slot.room,
    }));
    setTimetable((prev) => [...prev, ...newEntries]);

    setAttendance((prev) => {
      if (prev.some((a) => a.courseCode === course.code)) return prev;
      return [
        ...prev,
        {
          courseCode: course.code,
          courseTitle: course.title,
          attended: 0,
          total: 0,
        },
      ];
    });

    addToast(`Enrolled in ${course.code} — ${course.title}.`, 'success');
    return { ok: true };
  };

  const dropCourse = (courseCode: string) => {
    const target = courses.find((c) => c.code === courseCode);
    if (!target) return;

    setCourses((prev) => prev.filter((c) => c.code !== courseCode));
    setTimetable((prev) => prev.filter((t) => t.courseCode !== courseCode));
    setAttendance((prev) => prev.filter((a) => a.courseCode !== courseCode));

    addToast(`Dropped ${courseCode}. You can re-add it anytime from Add Course.`, 'info');
  };

  const markAnnouncementRead = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: true } : a))
    );
  };

  const toggleAnnouncementRead = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: !a.isRead } : a))
    );
  };

  const toggleAnnouncementBookmark = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isBookmarked: !a.isBookmarked } : a))
    );
  };

  const updateProfile = (next: StudentProfile) => {
    setProfile(next);
    addToast('Profile settings saved.', 'success');
  };

  const resetDemoData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setProfile(DEMO_PROFILE);
    setCourses(DEMO_COURSES);
    setTimetable(DEMO_TIMETABLE);
    setAttendance(DEMO_ATTENDANCE);
    setAssignments(DEMO_ASSIGNMENTS);
    setAnnouncements(DEMO_ANNOUNCEMENTS);
    addToast('Portal data reset to default demo state.', 'info');
  };

  return (
    <PortalContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        activeRoute,
        setActiveRoute,
        profile,
        updateProfile,
        courses,
        enrollCourse,
        dropCourse,
        timetable,
        attendance,
        grades: DEMO_GRADES,
        assignments,
        submitAssignment,
        withdrawSubmission,
        announcements,
        markAnnouncementRead,
        toggleAnnouncementRead,
        toggleAnnouncementBookmark,
        resetDemoData,
        toasts,
        addToast,
        dismissToast,
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export const usePortal = (): PortalContextValue => {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
};
