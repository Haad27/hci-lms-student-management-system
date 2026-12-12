import React from 'react';
import { usePortal } from '../context/PortalContext';
import { Card } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';

function getAttendanceStatus(pct: number): { label: string; variant: BadgeVariant; barColor: string } {
  if (pct >= 85) return { label: 'Good', variant: 'success', barColor: 'bg-emerald-600' };
  if (pct >= 75) return { label: 'Warning', variant: 'warning', barColor: 'bg-amber-500' };
  return { label: 'Low', variant: 'danger', barColor: 'bg-rose-600' };
}

export const AttendanceScreen: React.FC = () => {
  const { attendance } = usePortal();

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Attended</th>
              <th className="px-5 py-3">Total</th>
              <th className="px-5 py-3">Percentage</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {attendance.map((record) => {
              const pct = Math.round((record.attended / record.total) * 100);
              const status = getAttendanceStatus(pct);
              return (
                <tr key={record.courseCode} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-slate-900">{record.courseCode}</span>{' '}
                    <span className="text-slate-600">— {record.courseTitle}</span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{record.attended}</td>
                  <td className="px-5 py-3.5 text-slate-700">{record.total}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                        <div className={`h-full ${status.barColor}`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-medium text-slate-900">{pct}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant={status.variant} dot>
                      {status.label}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
