import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';

export const SettingsScreen: React.FC = () => {
  const { profile, updateProfile } = usePortal();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [department, setDepartment] = useState(profile.department);
  const [semester, setSemester] = useState(profile.semester);
  const [emailAlerts, setEmailAlerts] = useState(profile.emailAlerts);
  const [deadlineReminders, setDeadlineReminders] = useState(profile.deadlineReminders);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !department.trim() || !semester.trim()) {
      setError('Please fill in all required profile fields.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    updateProfile({
      ...profile,
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      semester: semester.trim(),
      emailAlerts,
      deadlineReminders,
    });
  };

  return (
    <Card>
      <CardHeader title="Profile & Preferences" subtitle="Manage your student information and alerts" />
      <CardBody>
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="profile-id" className="block text-sm font-medium text-slate-700">
              Student ID
            </label>
            <input
              id="profile-id"
              type="text"
              value={profile.id}
              disabled
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2 text-sm text-slate-500"
            />
          </div>

          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700">
              Email <span className="text-rose-600">*</span>
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-dept" className="block text-sm font-medium text-slate-700">
                Department <span className="text-rose-600">*</span>
              </label>
              <input
                id="profile-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="profile-sem" className="block text-sm font-medium text-slate-700">
                Semester <span className="text-rose-600">*</span>
              </label>
              <input
                id="profile-sem"
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <label className="flex items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700"
              />
              Receive announcement email alerts
            </label>

            <label className="flex items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={deadlineReminders}
                onChange={(e) => setDeadlineReminders(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700"
              />
              Receive assignment deadline reminders
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};
