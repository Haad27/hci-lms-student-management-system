import React, { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';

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
  const { profile, updateProfile, resetDemoData, addToast } = usePortal();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [department, setDepartment] = useState(profile.department);
  const [semester, setSemester] = useState(profile.semester);
  const [emailAlerts, setEmailAlerts] = useState(profile.emailAlerts);
  const [deadlineReminders, setDeadlineReminders] = useState(profile.deadlineReminders);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setEmail(profile.email);
    setDepartment(profile.department);
    setSemester(profile.semester);
    setEmailAlerts(profile.emailAlerts);
    setDeadlineReminders(profile.deadlineReminders);
    setFieldErrors({});
  }, [profile]);

  const hasUnsavedChanges =
    name.trim() !== profile.name ||
    email.trim() !== profile.email ||
    department.trim() !== profile.department ||
    semester.trim() !== profile.semester ||
    emailAlerts !== profile.emailAlerts ||
    deadlineReminders !== profile.deadlineReminders;

  const clearFieldError = (field: keyof FieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleDiscard = () => {
    setName(profile.name);
    setEmail(profile.email);
    setDepartment(profile.department);
    setSemester(profile.semester);
    setEmailAlerts(profile.emailAlerts);
    setDeadlineReminders(profile.deadlineReminders);
    setFieldErrors({});
    addToast('Unsaved profile edits discarded.', 'info');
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
      name: trimmedName,
      email: trimmedEmail,
      department: trimmedDept,
      semester: trimmedSem,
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
    <div className="space-y-6">
      <Card>
        <CardHeader title="Profile & Preferences" subtitle="Manage your student information and alerts" />
        <CardBody>
          <form onSubmit={handleSubmit} className="max-w-xl space-y-4" noValidate>
            {hasUnsavedChanges && (
              <div
                role="status"
                className="flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900"
              >
                <span className="flex items-center gap-2 font-medium">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  You have unsaved changes.
                </span>
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="font-semibold underline hover:text-amber-950"
                >
                  Discard
                </button>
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

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Save Changes
              </button>
              {hasUnsavedChanges && (
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Discard Changes
                </button>
              )}
            </div>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Prototype & Usability Test Controls"
          subtitle="Restore default courses, submissions, notices, and profile fields between test sessions"
        />
        <CardBody className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-slate-600">
            All changes made in this interactive prototype (course add/drop, assignment submissions,
            bookmarks, and profile updates) are saved locally in your browser.
          </p>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Demo Data
          </button>
        </CardBody>
      </Card>

      <Modal
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset All Demo Data?"
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            This will restore the original 4 enrolled courses, reset all submitted assignments back
            to their initial state, clear bookmarks, and restore default profile settings.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setConfirmResetOpen(false);
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            >
              Yes, Reset Data
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
