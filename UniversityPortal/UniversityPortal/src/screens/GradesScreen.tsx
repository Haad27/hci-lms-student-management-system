import React, { useMemo, useState } from 'react';
import { Calculator, History, RotateCcw } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { GradeRecord } from '../types/portal';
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

interface SemesterRecord {
  id: string;
  shortLabel: string;
  label: string;
  term: string;
  sgpa: number;
  cgpa: number;
  credits: number;
  grades: GradeRecord[];
}

const PAST_SEMESTERS: SemesterRecord[] = [
  {
    id: 'sem-4',
    shortLabel: '4th Sem',
    label: '4th Semester',
    term: 'Spring 2026',
    sgpa: 3.78,
    cgpa: 3.76,
    credits: 16,
    grades: [
      { courseCode: 'CS221', courseTitle: 'Algorithms & Complexity', assessment: 'Final Exam', obtained: 46, total: 50, grade: 'A' },
      { courseCode: 'CS212', courseTitle: 'Computer Architecture', assessment: 'Final Exam', obtained: 43, total: 50, grade: 'A-' },
      { courseCode: 'SE201', courseTitle: 'Software Engineering', assessment: 'Project & Final', obtained: 86, total: 100, grade: 'A-' },
      { courseCode: 'MT205', courseTitle: 'Probability & Statistics', assessment: 'Final Exam', obtained: 40, total: 50, grade: 'B+' },
    ],
  },
  {
    id: 'sem-3',
    shortLabel: '3rd Sem',
    label: '3rd Semester',
    term: 'Fall 2025',
    sgpa: 3.81,
    cgpa: 3.75,
    credits: 16,
    grades: [
      { courseCode: 'CS201', courseTitle: 'Data Structures', assessment: 'Final Exam', obtained: 47, total: 50, grade: 'A' },
      { courseCode: 'CS204', courseTitle: 'Discrete Mathematics', assessment: 'Final Exam', obtained: 44, total: 50, grade: 'A-' },
      { courseCode: 'EE210', courseTitle: 'Digital Logic Design', assessment: 'Lab & Final', obtained: 88, total: 100, grade: 'A' },
      { courseCode: 'HM202', courseTitle: 'Engineering Economics', assessment: 'Final Exam', obtained: 41, total: 50, grade: 'B+' },
    ],
  },
  {
    id: 'sem-2',
    shortLabel: '2nd Sem',
    label: '2nd Semester',
    term: 'Spring 2025',
    sgpa: 3.72,
    cgpa: 3.71,
    credits: 15,
    grades: [
      { courseCode: 'CS102', courseTitle: 'Object-Oriented Programming', assessment: 'Final Project', obtained: 90, total: 100, grade: 'A' },
      { courseCode: 'MT102', courseTitle: 'Linear Algebra', assessment: 'Final Exam', obtained: 42, total: 50, grade: 'A-' },
      { courseCode: 'PH102', courseTitle: 'Applied Physics', assessment: 'Final Exam', obtained: 39, total: 50, grade: 'B+' },
      { courseCode: 'HM102', courseTitle: 'Communication Skills', assessment: 'Final Presentation', obtained: 43, total: 50, grade: 'A-' },
    ],
  },
  {
    id: 'sem-1',
    shortLabel: '1st Sem',
    label: '1st Semester',
    term: 'Fall 2024',
    sgpa: 3.70,
    cgpa: 3.70,
    credits: 15,
    grades: [
      { courseCode: 'CS101', courseTitle: 'Programming Fundamentals', assessment: 'Final Exam', obtained: 45, total: 50, grade: 'A' },
      { courseCode: 'MT101', courseTitle: 'Calculus & Analytical Geometry', assessment: 'Final Exam', obtained: 41, total: 50, grade: 'A-' },
      { courseCode: 'PH101', courseTitle: 'Mechanics & Waves', assessment: 'Final Exam', obtained: 38, total: 50, grade: 'B+' },
      { courseCode: 'HM101', courseTitle: 'English Composition', assessment: 'Final Essay', obtained: 42, total: 50, grade: 'A-' },
    ],
  },
];

function getStanding(gpa: number): { label: string; variant: BadgeVariant } {
  if (gpa >= 3.5) return { label: "Dean's Honor List", variant: 'success' };
  if (gpa >= 2.5) return { label: 'Good Academic Standing', variant: 'primary' };
  if (gpa >= 2.0) return { label: 'Satisfactory Standing', variant: 'warning' };
  return { label: 'Academic Probation Risk', variant: 'danger' };
}

export const GradesScreen: React.FC = () => {
  const { grades, courses } = usePortal();

  const [selectedSemesterId, setSelectedSemesterId] = useState<string>('sem-5');
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [courseFilter, setCourseFilter] = useState<string>('All');
  const [showCalculator, setShowCalculator] = useState(false);
  const [targetGrades, setTargetGrades] = useState<Record<string, string>>({});

  const semesterRecords = useMemo<SemesterRecord[]>(() => {
    const currentCredits = courses.reduce((sum, c) => sum + c.credits, 0);
    return [
      {
        id: 'sem-5',
        shortLabel: '5th Sem',
        label: '5th Semester (Current)',
        term: 'Fall 2026',
        sgpa: 3.67,
        cgpa: 3.74,
        credits: currentCredits || 12,
        grades,
      },
      ...PAST_SEMESTERS,
    ];
  }, [courses, grades]);

  const activeSemester =
    semesterRecords.find((s) => s.id === selectedSemesterId) ?? semesterRecords[0];
  const isCurrentSemester = activeSemester.id === 'sem-5';

  const semesterGrades = activeSemester.grades;
  const courseCodes = ['All', ...Array.from(new Set(semesterGrades.map((g) => g.courseCode)))];
  const visibleGrades =
    courseFilter === 'All'
      ? semesterGrades
      : semesterGrades.filter((g) => g.courseCode === courseFilter);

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
  const displaySgpa =
    isCurrentSemester && showCalculator ? projectedSgpa : activeSemester.sgpa;
  const standing = getStanding(displaySgpa);

  const handleSelectSemester = (semId: string) => {
    setSelectedSemesterId(semId);
    setCourseFilter('All');
    if (semId !== 'sem-5' && showCalculator) {
      setShowCalculator(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardBody className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-8">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {isCurrentSemester && showCalculator
                  ? 'Projected Semester GPA (What-If)'
                  : `${activeSemester.shortLabel} GPA (SGPA)`}
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {displaySgpa.toFixed(2)} / 4.00
              </p>
            </div>
            <div className="hidden h-10 w-px bg-slate-200 sm:block" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-slate-500">
                Cumulative GPA (CGPA)
              </p>
              <p className="mt-1 text-2xl font-bold text-blue-700">
                {activeSemester.cgpa.toFixed(2)} / 4.00
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={standing.variant}>{standing.label}</Badge>
            <button
              type="button"
              onClick={() => setShowBreakdown((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                showBreakdown
                  ? 'bg-blue-700 text-white hover:bg-blue-800'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <History className="h-4 w-4" aria-hidden="true" />
              {showBreakdown ? 'Hide Semester Breakdown' : 'Semester Breakdown'}
            </button>
            {isCurrentSemester && (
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
            )}
          </div>
        </CardBody>
      </Card>

      {showBreakdown && (
        <Card>
          <CardHeader
            title="Per-Semester GPA & CGPA"
            subtitle="Select any semester to inspect its SGPA, CGPA, and course results"
          />
          <CardBody>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {semesterRecords.map((sem) => {
                const isSelected = sem.id === selectedSemesterId;
                return (
                  <button
                    key={sem.id}
                    type="button"
                    onClick={() => handleSelectSemester(sem.id)}
                    className={`rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-900">{sem.shortLabel}</p>
                    <p className="text-[11px] text-slate-500">{sem.term}</p>
                    <div className="mt-2.5 flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-slate-500">SGPA</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {sem.sgpa.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-slate-500">CGPA</span>
                      <span className="font-bold text-blue-700 tabular-nums">
                        {sem.cgpa.toFixed(2)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardBody>
        </Card>
      )}

      {isCurrentSemester && showCalculator && (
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

      {/* Semester Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Select semester">
          {semesterRecords.map((sem) => {
            const active = sem.id === selectedSemesterId;
            return (
              <button
                key={sem.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectSemester(sem.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sem.shortLabel}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-slate-500">
          {activeSemester.label} · {activeSemester.term} ({activeSemester.credits} credits)
        </span>
      </div>

      {/* Course Filter Pills */}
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
                  <tr key={`${activeSemester.id}-${g.courseCode}-${g.assessment}`} className="hover:bg-slate-50/70">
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
