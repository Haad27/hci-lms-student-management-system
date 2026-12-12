import React, { useState } from 'react';
import { Eye, EyeOff, GraduationCap, Moon, Sun } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LoginScreen: React.FC = () => {
  const { login, darkMode, toggleDarkMode } = usePortal();
  const [email, setEmail] = useState('amina.tariq@giki.edu.pk');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const errors: { email?: string; password?: string } = {};

    if (!trimmedEmail) {
      errors.email = 'Please enter your student email or ID.';
    } else if (trimmedEmail.includes('@') && !EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (password.trim().length < 4) {
      errors.password = 'Password must be at least 4 characters.';
    }

    if (errors.email || errors.password) {
      setFieldErrors(errors);
      setFormError('Please fix the highlighted fields to sign in.');
      return;
    }

    setFieldErrors({});
    setFormError('');
    const ok = login(trimmedEmail, password);
    if (!ok) {
      setFormError('Invalid credentials. Please check your details and try again.');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <button
        type="button"
        onClick={toggleDarkMode}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        title={darkMode ? 'Light mode' : 'Dark mode'}
        className="absolute top-4 right-4 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
      >
        {darkMode ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      </button>
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
            <GraduationCap className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">University Portal</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in with your student account</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {formError}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Student Email or ID <span className="text-rose-600">*</span>
            </label>
            <input
              id="login-email"
              type="text"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="e.g. amina.tariq@giki.edu.pk"
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none ${
                fieldErrors.email
                  ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20'
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password <span className="text-rose-600">*</span>
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                aria-invalid={Boolean(fieldErrors.password)}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder="Enter your password"
                className={`w-full rounded-lg border py-2 pr-10 pl-3.5 text-sm text-slate-900 focus:ring-2 focus:outline-none ${
                  fieldErrors.password
                    ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-700"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1 text-xs text-rose-600">{fieldErrors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Sign In
          </button>
        </form>

        <p className="mt-5 rounded-lg bg-slate-50 px-3.5 py-2.5 text-center text-xs text-slate-500">
          Demo prototype: pre-filled credentials are ready, or enter any email/ID and 4+ character password.
        </p>
      </div>
    </div>
  );
};
