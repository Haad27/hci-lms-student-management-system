import React from 'react';
import { Bell, BookOpen, Calendar, CheckSquare, ClipboardList } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const DashboardScreen: React.FC = () => {
  const { profile, courses, attendance, assignments, announcements, setActiveRoute } = usePortal();

  const totalAttended = attendance.reduce((sum, r) => sum + r.attended, 0);
  const totalClasses = attendance.reduce((sum, r) => sum + r.total, 0);
  const avgAttendance = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;

  const pendingAssignments = assignments.filter((a) => a.status === 'pending');

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-bold text-slate-900">Welcome back, {profile.name}</h2>
        <p className="mt-1 text-sm text-slate-600">
          {profile.department} • {profile.semester} • ID: {profile.id}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardBody>
            <p className="text-xs font-medium text-slate-500">Enrolled Courses</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{courses.length}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs font-medium text-slate-500">Average Attendance</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{avgAttendance}%</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs font-medium text-slate-500">Pending Assignments</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{pendingAssignments.length}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs font-medium text-slate-500">Current GPA</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">3.67</p>
          </CardBody>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveRoute('timetable')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <Calendar className="h-4 w-4 text-blue-700" />
          View Timetable
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('attendance')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <CheckSquare className="h-4 w-4 text-blue-700" />
          Check Attendance
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('assignments')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <ClipboardList className="h-4 w-4 text-blue-700" />
          Assignments
        </button>
        <button
          type="button"
          onClick={() => setActiveRoute('courses')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          <BookOpen className="h-4 w-4 text-blue-700" />
          My Courses
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Upcoming Deadlines"
            subtitle="Pending assignments"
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
            {pendingAssignments.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500">
                    {item.courseCode} • Due {item.dueDate}
                  </p>
                </div>
                <Badge variant="warning">Pending</Badge>
              </div>
            ))}
            {pendingAssignments.length === 0 && (
              <p className="px-5 py-6 text-sm text-slate-500">No pending assignments.</p>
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
              <div key={notice.id} className="flex items-start justify-between gap-4 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">{notice.title}</p>
                  <p className="text-xs text-slate-500">{notice.date}</p>
                </div>
                <Badge variant="info">
                  <Bell className="h-3 w-3" />
                  {notice.category}
                </Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
