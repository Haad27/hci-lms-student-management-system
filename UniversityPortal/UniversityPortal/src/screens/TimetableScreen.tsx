import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { DayOfWeek, TimetableEntry } from '../types/portal';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';

const DAYS: ('All' | DayOfWeek)[] = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const DAY_ORDER: Record<DayOfWeek, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5 };

export const TimetableScreen: React.FC = () => {
  const { timetable, courses, setActiveRoute } = usePortal();
  const [selectedDay, setSelectedDay] = useState<'All' | DayOfWeek>('All');
  const [selectedEntry, setSelectedEntry] = useState<TimetableEntry | null>(null);

  const sorted = [...timetable].sort(
    (a, b) => DAY_ORDER[a.day] - DAY_ORDER[b.day] || a.time.localeCompare(b.time)
  );

  const rows =
    selectedDay === 'All' ? sorted : sorted.filter((entry) => entry.day === selectedDay);

  const matchedCourse = selectedEntry
    ? courses.find((c) => c.code === selectedEntry.courseCode)
    : undefined;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Weekly Timetable</h1>
          <p className="mt-1 text-sm text-slate-600">
            Filter classes by weekday or select any row to inspect room and instructor details.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter timetable by weekday">
        {DAYS.map((day) => {
          const active = selectedDay === day;
          const count =
            day === 'All'
              ? timetable.length
              : timetable.filter((entry) => entry.day === day).length;
          return (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDay(day)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{day}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs ${
                  active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={selectedDay === 'All' ? 'No classes scheduled' : `No classes on ${selectedDay}`}
          description={
            selectedDay === 'All'
              ? 'Enroll in courses from My Courses to populate your weekly schedule.'
              : 'You have a free schedule on this day based on your currently enrolled courses.'
          }
          action={
            selectedDay !== 'All'
              ? { label: 'Show Full Week', onClick: () => setSelectedDay('All') }
              : { label: 'Go to Courses', onClick: () => setActiveRoute('courses') }
          }
        />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <th className="px-5 py-3">Day</th>
                  <th className="px-5 py-3">Time</th>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Room</th>
                  <th className="px-5 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      <Badge variant="neutral">{entry.day}</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{entry.time}</td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-slate-900">{entry.courseCode}</span>{' '}
                      <span className="text-slate-600">— {entry.courseTitle}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{entry.room}</td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEntry(entry);
                        }}
                        className="text-xs font-semibold text-blue-700 hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        open={Boolean(selectedEntry)}
        onClose={() => setSelectedEntry(null)}
        title={selectedEntry ? `${selectedEntry.courseCode} — ${selectedEntry.courseTitle}` : ''}
        subtitle={selectedEntry ? `${selectedEntry.day} • ${selectedEntry.time}` : undefined}
        maxWidth="sm"
      >
        {selectedEntry && (
          <div className="space-y-4 text-sm text-slate-700">
            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>
                  <strong>Time:</strong> {selectedEntry.day}, {selectedEntry.time}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>
                  <strong>Location:</strong> {selectedEntry.room}
                </span>
              </p>
              {matchedCourse && (
                <p className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>
                    <strong>Instructor:</strong> {matchedCourse.instructor}
                  </span>
                </p>
              )}
            </div>

            {matchedCourse && (
              <p className="text-xs leading-relaxed text-slate-600">{matchedCourse.description}</p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedEntry(null);
                  setActiveRoute('courses');
                }}
                className="rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                Open My Courses
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
