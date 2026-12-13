import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z]+(?:[\s'-][A-Za-z]+)*$/;
const DEPARTMENT_REGEX = /^[A-Za-z]+(?:[\s&-][A-Za-z]+)*$/;
const SEMESTER_REGEX = /^(?:[1-8](?:st|nd|rd|th)\s+Semester|Semester\s+[1-8])$/i;

interface FieldErrors {
  name?: string;
  email?: string;
  department?: string;
  semester?: string;
}

export const SettingsScreen: React.FC = () => {
  const { profile, updateProfile, addToast } = usePortal();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [department, setDepartment] = useState(profile.department);
  const [semester, setSemester] = useState(profile.semester);
  const [emailAlerts, setEmailAlerts] = useState(profile.emailAlerts);
  const [deadlineReminders, setDeadlineReminders] = useState(profile.deadlineReminders);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const clearFieldError = (field: keyof FieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: FieldErrors = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDept = department.trim();
    const trimmedSem = semester.trim();

    if (!trimmedName) {
      errors.name = 'Full name is required.';
    } else if (trimmedName.length < 2 || !NAME_REGEX.test(trimmedName)) {
      errors.name = 'Full name must contain only letters and spaces (at least 2 characters).';
    }

    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address (e.g. name@giki.edu.pk).';
    }

    if (!trimmedDept) {
      errors.department = 'Department is required.';
    } else if (trimmedDept.length < 2 || !DEPARTMENT_REGEX.test(trimmedDept)) {
      errors.department = 'Department must contain only letters (e.g. Computer Science).';
    }

    if (!trimmedSem) {
      errors.semester = 'Semester is required.';
    } else if (!SEMESTER_REGEX.test(trimmedSem)) {
      errors.semester = 'Enter a valid semester (e.g. 5th Semester).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      addToast('Please fix the highlighted fields.', 'error');
      return;
    }

    setFieldErrors({});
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

  const inputClass = (hasError: boolean) =>
    `mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none ${
      hasError
        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20'
    }`;

  return (
    <Card>
      <CardHeader title="Profile & Preferences" subtitle="Manage your student information and alerts" />
      <CardBody>
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4" noValidate>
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
              aria-invalid={Boolean(fieldErrors.name)}
              onChange={(e) => {
                setName(e.target.value);
                clearFieldError('name');
              }}
              className={inputClass(Boolean(fieldErrors.name))}
            />
            {fieldErrors.name && <p className="mt-1 text-xs text-rose-600">{fieldErrors.name}</p>}
          </div>

          <div>
            <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700">
              Email <span className="text-rose-600">*</span>
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              className={inputClass(Boolean(fieldErrors.email))}
            />
            {fieldErrors.email && <p className="mt-1 text-xs text-rose-600">{fieldErrors.email}</p>}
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
                aria-invalid={Boolean(fieldErrors.department)}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  clearFieldError('department');
                }}
                className={inputClass(Boolean(fieldErrors.department))}
              />
              {fieldErrors.department && (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.department}</p>
              )}
            </div>

            <div>
              <label htmlFor="profile-sem" className="block text-sm font-medium text-slate-700">
                Semester <span className="text-rose-600">*</span>
              </label>
              <input
                id="profile-sem"
                type="text"
                value={semester}
                aria-invalid={Boolean(fieldErrors.semester)}
                onChange={(e) => {
                  setSemester(e.target.value);
                  clearFieldError('semester');
                }}
                className={inputClass(Boolean(fieldErrors.semester))}
              />
              {fieldErrors.semester && (
                <p className="mt-1 text-xs text-rose-600">{fieldErrors.semester}</p>
              )}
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
