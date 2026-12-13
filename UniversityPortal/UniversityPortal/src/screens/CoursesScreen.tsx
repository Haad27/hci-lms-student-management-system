import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  FileText,
  Mail,
  Plus,
  Search,
  Trash2,
  User,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { COURSE_CATALOG, MAX_CREDIT_HOURS } from '../data/mockPortalData';
import { CatalogCourse, Course } from '../types/portal';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';

export const CoursesScreen: React.FC = () => {
  const { courses, enrollCourse, dropCourse } = usePortal();

  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [dropTarget, setDropTarget] = useState<Course | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [enrollError, setEnrollError] = useState('');

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);

  const filteredCatalog = COURSE_CATALOG.filter((item) => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.code.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.instructor.toLowerCase().includes(q)
    );
  });

  const handleEnroll = (item: CatalogCourse) => {
    const result = enrollCourse(item);
    if (!result.ok && result.error) {
      setEnrollError(result.error);
    } else {
      setEnrollError('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">My Courses</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage enrolled semester courses, inspect syllabi, or add and drop subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-700">
            Credit Load:{' '}
            <strong className={totalCredits >= MAX_CREDIT_HOURS ? 'text-amber-700' : 'text-slate-900'}>
              {totalCredits} / {MAX_CREDIT_HOURS} Credits
            </strong>
          </div>

          <button
            type="button"
            onClick={() => {
              setEnrollError('');
              setCatalogSearch('');
              setCatalogOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Course
          </button>
        </div>
      </div>

      {courses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No enrolled courses"
          description="You have dropped all courses for this semester. Open the course catalog to register."
          action={{
            label: 'Browse Course Catalog',
            onClick: () => {
              setEnrollError('');
              setCatalogOpen(true);
            },
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.id} className="flex flex-col justify-between">
              <CardBody className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary">{course.code}</Badge>
                    <Badge variant="neutral">{course.credits} Credits</Badge>
                  </div>

                  <h2 className="text-base font-semibold text-slate-900">{course.title}</h2>
                  <p className="text-sm text-slate-600">{course.description}</p>

                  <div className="space-y-1 pt-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      Instructor: <span className="font-medium text-slate-800">{course.instructor}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {course.schedule}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setDetailCourse(course)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    View Details
                  </button>

                  <button
                    type="button"
                    onClick={() => setDropTarget(course)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Drop Course
                  </button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {/* Course Details Modal */}
      <Modal
        open={Boolean(detailCourse)}
        onClose={() => setDetailCourse(null)}
        title={detailCourse ? `${detailCourse.code} — ${detailCourse.title}` : ''}
        subtitle={detailCourse ? `${detailCourse.credits} Credit Hours • ${detailCourse.schedule}` : undefined}
      >
        {detailCourse && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-700">{detailCourse.description}</p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-medium text-slate-900">{detailCourse.instructor}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {detailCourse.email}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Course Resources
              </h4>
              <ul className="mt-2 space-y-1.5">
                {detailCourse.resources.map((res) => (
                  <li
                    key={res}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700"
                  >
                    <FileText className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Course (Registration Catalog) Modal */}
      <Modal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        title="Add Course (Registration Catalog)"
        subtitle={`Current semester load: ${totalCredits} / ${MAX_CREDIT_HOURS} credits`}
        maxWidth="lg"
      >
        <div className="space-y-4">
          {enrollError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{enrollError}</span>
            </div>
          )}

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search by course code, title, or instructor..."
              value={catalogSearch}
              onChange={(e) => setCatalogSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="space-y-2.5">
            {filteredCatalog.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No catalog courses match "{catalogSearch}".
              </p>
            ) : (
              filteredCatalog.map((item) => {
                const alreadyEnrolled = courses.some((c) => c.code === item.code);
                return (
                  <div
                    key={item.code}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="primary">{item.code}</Badge>
                        <Badge variant="neutral">{item.credits} Credits</Badge>
                        {alreadyEnrolled && <Badge variant="success">Enrolled</Badge>}
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-600">
                        {item.instructor} • {item.schedule}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={alreadyEnrolled}
                      onClick={() => handleEnroll(item)}
                      className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        alreadyEnrolled
                          ? 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400'
                          : 'bg-blue-700 text-white hover:bg-blue-800'
                      }`}
                    >
                      {alreadyEnrolled ? 'Enrolled' : 'Add Course'}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </Modal>

      {/* Drop Course Confirmation Modal */}
      <Modal
        open={Boolean(dropTarget)}
        onClose={() => setDropTarget(null)}
        title={dropTarget ? `Drop ${dropTarget.code}?` : 'Drop Course'}
        subtitle={dropTarget?.title}
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Dropping <strong>{dropTarget?.code}</strong> ({dropTarget?.credits} credits) will remove
            it from your <strong>Courses</strong>, <strong>Timetable</strong>, and{' '}
            <strong>Attendance</strong> pages. You can re-add it later from the catalog.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDropTarget(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Keep Course
            </button>
            <button
              type="button"
              onClick={() => {
                if (dropTarget) {
                  dropCourse(dropTarget.code);
                  setDropTarget(null);
                }
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            >
              Yes, Drop Course
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CoursesScreen;
