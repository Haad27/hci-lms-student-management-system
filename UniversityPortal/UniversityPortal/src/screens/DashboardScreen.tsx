import React from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  CheckSquare,
  ClipboardList,
  GraduationCap,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { MAX_CREDIT_HOURS } from '../data/mockPortalData';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

function formatShortDueDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function isPastDue(dueDate: string): boolean {
  const parsed = new Date(dueDate).getTime();
  return !Number.isNaN(parsed) && Date.now() > parsed;
}

export const DashboardScreen: React.FC = () => {
  const { profile, courses, attendance, assignments, announcements, setActiveRoute } = usePortal();

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalAttended = attendance.reduce((sum, r) => sum + r.attended, 0);
  const totalClasses = attendance.reduce((sum, r) => sum + r.total, 0);
  const avgAttendance = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 100;

  const pendingAssignments = assignments.filter((a) => a.status === 'pending');
  const unreadNotices = announcements.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Welcome back, {profile.name}</h2>
          <p className="mt-1 text-sm text-slate-600">
            {profile.department} • {profile.semester} • ID: {profile.id}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">
            {totalCredits} / {MAX_CREDIT_HOURS} Credits
          </Badge>
          {unreadNotices > 0 && (
            <Badge variant="warning" dot>
              {unreadNotices} Unread Notice{unreadNotices > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => setActiveRoute('courses')}
          className="text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <Card className="h-full hover:border-blue-300">
            <CardBody>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">Enrolled Courses</p>
                <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-1 text-2xl font-bold text-slate-900">{courses.length}</p>
              <p className="mt-1 text-xs text-slate-500">{totalCredits} total credits</p>
            </CardBody>
          </Card>
        </button>

        <button
          type="button"
          onClick={() => setActiveRoute('attendance')}
          className="text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <Card className="h-full hover:border-blue-300">
            <CardBody>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">Average Attendance</p>
                <CheckSquare className="h-4 w-4 text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-1 text-2xl font-bold text-slate-900">{avgAttendance}%</p>
              <p className="mt-1 text-xs text-slate-500">
                {totalClasses > 0 ? `${totalAttended}/${totalClasses} classes` : 'No classes logged'}
              </p>
            </CardBody>
          </Card>
        </button>

        <button
          type="button"
          onClick={() => setActiveRoute('assignments')}
          className="text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <Card className="h-full hover:border-blue-300">
            <CardBody>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">Pending Assignments</p>
                <ClipboardList className="h-4 w-4 text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-1 text-2xl font-bold text-slate-900">{pendingAssignments.length}</p>
              <p className="mt-1 text-xs text-slate-500">
                {pendingAssignments.length === 0 ? 'All caught up' : 'Action required'}
              </p>
            </CardBody>
          </Card>
        </button>

        <button
          type="button"
          onClick={() => setActiveRoute('grades')}
          className="text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <Card className="h-full hover:border-blue-300">
            <CardBody>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">Current GPA</p>
                <GraduationCap className="h-4 w-4 text-blue-700" aria-hidden="true" />
              </div>
              <p className="mt-1 text-2xl font-bold text-slate-900">3.67</p>
              <p className="mt-1 text-xs text-emerald-700">Good Standing</p>
            </CardBody>
          </Card>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveRoute('timetable')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <Calendar className="h-4 w-4 text-blue-700" aria-hidden="true" />
          View Timetable
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('attendance')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <CheckSquare className="h-4 w-4 text-blue-700" aria-hidden="true" />
          Check Attendance
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('assignments')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <ClipboardList className="h-4 w-4 text-blue-700" aria-hidden="true" />
          Submit Assignments
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('courses')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <BookOpen className="h-4 w-4 text-blue-700" aria-hidden="true" />
          Add / Drop Courses
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Upcoming Deadlines"
            subtitle="Click an item to open Assignments"
            action={
              <button
                type="button"
                onClick={() => setActiveRoute('assignments')}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                View all
              </button>
            }
          />
          <CardBody className="divide-y divide-slate-100 p-0">
            {pendingAssignments.slice(0, 3).map((item) => {
              const overdue = isPastDue(item.dueDate);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRoute('assignments')}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{item.title}</p>
                    <p className={`text-xs ${overdue ? 'font-medium text-rose-700' : 'text-slate-500'}`}>
                      {item.courseCode} • Due {formatShortDueDate(item.dueDate)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant={overdue ? 'danger' : 'warning'}>
                      {overdue ? 'Overdue' : 'Pending'}
                    </Badge>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
            {pendingAssignments.length === 0 && (
              <p className="px-5 py-6 text-sm text-slate-500">
                No pending assignments. All current tasks have been submitted.
              </p>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Recent Announcements"
            subtitle="Latest university notices"
            action={
              <button
                type="button"
                onClick={() => setActiveRoute('announcements')}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                View all
              </button>
            }
          />
          <CardBody className="divide-y divide-slate-100 p-0">
            {announcements.slice(0, 3).map((notice) => (
              <button
                key={notice.id}
                type="button"
                onClick={() => setActiveRoute('announcements')}
                className="flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-slate-900">{notice.title}</p>
                    {!notice.isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" aria-label="Unread" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{notice.date}</p>
                </div>
                <Badge variant="info">
                  <Bell className="h-3 w-3" aria-hidden="true" />
                  {notice.category}
                </Badge>
              </button>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
