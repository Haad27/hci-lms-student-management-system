import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { DayOfWeek } from '../types/portal';
import { Card } from '../components/ui/Card';

const DAYS: ('All' | DayOfWeek)[] = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export const TimetableScreen: React.FC = () => {
  const { timetable } = usePortal();
  const [selectedDay, setSelectedDay] = useState<'All' | DayOfWeek>('All');

  const rows =
    selectedDay === 'All' ? timetable : timetable.filter((entry) => entry.day === selectedDay);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {DAYS.map((day) => {
          const active = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <th className="px-5 py-3">Day</th>
                <th className="px-5 py-3">Time</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-medium text-slate-900">{entry.day}</td>
                  <td className="px-5 py-3.5 text-slate-600">{entry.time}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-slate-900">{entry.courseCode}</span>{' '}
                    <span className="text-slate-600">— {entry.courseTitle}</span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{entry.room}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
