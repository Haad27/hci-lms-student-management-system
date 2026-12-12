import React from 'react';
import { PortalProvider, usePortal } from './context/PortalContext';
import { AppShell } from './components/layout/AppShell';
import { ToastContainer } from './components/ui/ToastContainer';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { CoursesScreen } from './screens/CoursesScreen';
import { TimetableScreen } from './screens/TimetableScreen';
import { AttendanceScreen } from './screens/AttendanceScreen';
import { GradesScreen } from './screens/GradesScreen';
import { AssignmentsScreen } from './screens/AssignmentsScreen';
import { AnnouncementsScreen } from './screens/AnnouncementsScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const PortalRouter: React.FC = () => {
  const { isLoggedIn, activeRoute } = usePortal();

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  let screen: React.ReactNode;
  switch (activeRoute) {
    case 'dashboard':
      screen = <DashboardScreen />;
      break;
    case 'courses':
      screen = <CoursesScreen />;
      break;
    case 'timetable':
      screen = <TimetableScreen />;
      break;
    case 'attendance':
      screen = <AttendanceScreen />;
      break;
    case 'grades':
      screen = <GradesScreen />;
      break;
    case 'assignments':
      screen = <AssignmentsScreen />;
      break;
    case 'announcements':
      screen = <AnnouncementsScreen />;
      break;
    case 'settings':
      screen = <SettingsScreen />;
      break;
    default:
      screen = <DashboardScreen />;
  }

  return <AppShell>{screen}</AppShell>;
};

export function App() {
  return (
    <PortalProvider>
      <PortalRouter />
      <ToastContainer />
    </PortalProvider>
  );
}

export default App;
