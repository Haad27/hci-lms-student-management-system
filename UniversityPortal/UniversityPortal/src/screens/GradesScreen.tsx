import React, { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';

const GRADE_POINTS: Record<string, number> = {
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  D: 1.0,
  F: 0.0,
};

const GRADE_OPTIONS = Object.keys(GRADE_POINTS);

function getStanding(gpa: number): { label: string; variant: BadgeVariant } {
  if (gpa >= 3.5) return { label: "Dean's Honor List", variant: 'success' };
  if (gpa >= 2.5) return { label: 'Good Academic Standing', variant: 'primary' };
  if (gpa >= 2.0) return { label: 'Satisfactory Standing', variant: 'warning' };
  return { label: 'Academic Probation Risk', variant: 'danger' };
}

export const GradesScreen: React.FC = () => {
  const { grades, courses } = usePortal();

  const [courseFilter, setCourseFilter] = useState<string>('All');
  const [showCalculator, setShowCalculator] = useState(false);
  const [targetGrades, setTargetGrades] = useState<Record<string, string>>({});

  const courseCodes = ['All', ...Array.from(new Set(grades.map((g) => g.courseCode)))];
  const visibleGrades =
    courseFilter === 'All' ? grades : grades.filter((g) => g.courseCode === courseFilter);

  const getInitialGrade = (courseCode: string) => {
    const existing = grades.find((g) => g.courseCode === courseCode);
    return existing?.grade ?? 'A-';
  };

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalQualityPoints = courses.reduce((sum, c) => {
    const selectedLetter = targetGrades[c.code] ?? getInitialGrade(c.code);
    const pts = GRADE_POINTS[selectedLetter] ?? 3.7;
    return sum + pts * c.credits;
  }, 0);

  const projectedSgpa = totalCredits > 0 ? totalQualityPoints / totalCredits : 0;
  const hasCustomTargets = Object.keys(targetGrades).length > 0;
  const displaySgpa = showCalculator ? projectedSgpa : 3.67;
  const standing = getStanding(displaySgpa);

  return (
    <div className="space-y-4">
      <Card>
        <CardBody className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-8">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {showCalculator ? 'Projected Semester GPA (What-If)' : 'Semester GPA (SGPA)'}
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {displaySgpa.toFixed(2)} / 4.00
              </p>
            </div>
            <div className="hidden h-10 w-px bg-slate-200 sm:block" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-slate-500">Cumulative GPA (CGPA)</p>
              <p className="mt-1 text-2xl font-bold text-blue-700">3.74 / 4.00</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={standing.variant}>{standing.label}</Badge>
            <button
              type="button"
              onClick={() => setShowCalculator((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                showCalculator
                  ? 'bg-blue-700 text-white hover:bg-blue-800'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              {showCalculator ? 'Hide GPA Estimator' : 'GPA What-If Estimator'}
            </button>
          </div>
        </CardBody>
      </Card>

      {showCalculator && (
        <Card>
          <CardHeader
            title="Semester GPA What-If Estimator"
            subtitle="Choose expected final grades for your enrolled courses to preview your projected SGPA"
            action={
              hasCustomTargets ? (
                <button
                  type="button"
                  onClick={() => setTargetGrades({})}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Estimates
                </button>
              ) : undefined
            }
          />
          <CardBody>
            {courses.length === 0 ? (
              <p className="text-sm text-slate-500">
                No enrolled courses available to calculate GPA. Add courses from My Courses.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {courses.map((course) => {
                  const selected = targetGrades[course.code] ?? getInitialGrade(course.code);
                  return (
                    <div
                      key={course.code}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {course.code} — {course.title}
                        </p>
                        <p className="text-xs text-slate-500">{course.credits} Credits</p>
                      </div>

                      <select
                        aria-label={`Expected grade for ${course.code}`}
                        value={selected}
                        onChange={(e) =>
                          setTargetGrades((prev) => ({
                            ...prev,
                            [course.code]: e.target.value,
                          }))
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      >
                        {GRADE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt} ({GRADE_POINTS[opt].toFixed(1)})
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            )}
          </CardBody>
        </Card>
      )}

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter assessments by course">
        {courseCodes.map((code) => {
          const active = courseFilter === code;
          return (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCourseFilter(code)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {code}
            </button>
          );
        })}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Assessment</th>
                <th className="px-5 py-3">Obtained</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Percentage</th>
                <th className="px-5 py-3">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleGrades.map((g) => {
                const pct = Math.round((g.obtained / g.total) * 100);
                return (
                  <tr key={`${g.courseCode}-${g.assessment}`} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-slate-900">{g.courseCode}</span>{' '}
                      <span className="text-slate-600">— {g.courseTitle}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">{g.assessment}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{g.obtained}</td>
                    <td className="px-5 py-3.5 text-slate-600">{g.total}</td>
                    <td className="px-5 py-3.5 text-slate-700">{pct}%</td>
                    <td className="px-5 py-3.5">
                      <Badge variant="primary">{g.grade}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
