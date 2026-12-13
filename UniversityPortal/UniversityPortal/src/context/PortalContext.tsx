import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Announcement,
  Assignment,
  AttendanceRecord,
  Course,
  GradeRecord,
  NavRoute,
  StudentProfile,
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
} from '../data/mockPortalData';

interface PortalContextValue {
  isLoggedIn: boolean;
  login: (name: string, password: string) => boolean;
  logout: () => void;
  activeRoute: NavRoute;
  setActiveRoute: (route: NavRoute) => void;
  profile: StudentProfile;
  updateProfile: (next: StudentProfile) => void;
  courses: Course[];
  timetable: TimetableEntry[];
  attendance: AttendanceRecord[];
  grades: GradeRecord[];
  assignments: Assignment[];
  submitAssignment: (id: string) => void;
  announcements: Announcement[];
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeRoute, setActiveRoute] = useState<NavRoute>('dashboard');
  const [profile, setProfile] = useState<StudentProfile>(DEMO_PROFILE);
  const [assignments, setAssignments] = useState<Assignment[]>(DEMO_ASSIGNMENTS);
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

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismissToast(id), 3500);
  };

  const login = (name: string, password: string) => {
    if (name.trim().toLowerCase() !== 'ali' || password !== '1234') {
      return false;
    }
    setIsLoggedIn(true);
    setActiveRoute('dashboard');
    addToast(`Welcome back, ${profile.name}`, 'success');
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setActiveRoute('dashboard');
  };

  const submitAssignment = (id: string) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'submitted' } : a))
    );
    addToast('Assignment marked as submitted.', 'success');
  };

  const updateProfile = (next: StudentProfile) => {
    setProfile(next);
    addToast('Profile settings saved.', 'success');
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
        courses: DEMO_COURSES,
        timetable: DEMO_TIMETABLE,
        attendance: DEMO_ATTENDANCE,
        grades: DEMO_GRADES,
        assignments,
        submitAssignment,
        announcements: DEMO_ANNOUNCEMENTS,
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
