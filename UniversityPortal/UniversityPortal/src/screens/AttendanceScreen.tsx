import React, { useState } from 'react';
import { CalendarCheck, Info, RotateCcw } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';

interface SimDelta {
  attended: number;
  total: number;
}

function getAttendanceStatus(pct: number): { label: string; variant: BadgeVariant; barClass: string } {
  if (pct >= 80) {
    return { label: 'Good', variant: 'success', barClass: 'bg-emerald-600' };
  }
  if (pct >= 75) {
    return { label: 'Warning', variant: 'warning', barClass: 'bg-amber-500' };
  }
  return { label: 'Low', variant: 'danger', barClass: 'bg-rose-600' };
}

export const AttendanceScreen: React.FC = () => {
  const { attendance } = usePortal();
  const [simDelta, setSimDelta] = useState<Record<string, SimDelta>>({});

  const hasAnySimulation = Object.values(simDelta).some((d) => d.total > 0);

  const simulateClass = (courseCode: string, attendedNext: boolean) => {
    setSimDelta((prev) => {
      const current = prev[courseCode] ?? { attended: 0, total: 0 };
      return {
        ...prev,
        [courseCode]: {
          attended: current.attended + (attendedNext ? 1 : 0),
          total: current.total + 1,
        },
      };
    });
  };

  const resetCourseSimulation = (courseCode: string) => {
    setSimDelta((prev) => {
      const next = { ...prev };
      delete next[courseCode];
      return next;
    });
  };

  const computedRows = attendance.map((row) => {
    const delta = simDelta[row.courseCode] ?? { attended: 0, total: 0 };
    const effAttended = row.attended + delta.attended;
    const effTotal = row.total + delta.total;
    const pct = effTotal === 0 ? 100 : Math.round((effAttended / effTotal) * 100);
    return {
      ...row,
      delta,
      effAttended,
      effTotal,
      pct,
      status: getAttendanceStatus(pct),
    };
  });

  const avgAttendance =
    computedRows.length === 0
      ? 0
      : Math.round(computedRows.reduce((sum, r) => sum + r.pct, 0) / computedRows.length);

  const atRiskCount = computedRows.filter((r) => r.pct < 80).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Attendance</h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor course eligibility (minimum 80% recommended) and test upcoming classes with the simulator.
          </p>
        </div>

        {hasAnySimulation && (
          <button
            type="button"
            onClick={() => setSimDelta({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset All Simulations
          </button>
        )}
      </div>

      {hasAnySimulation && (
        <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <strong>What-If Preview Active:</strong> Percentages include simulated future classes and do not modify official records.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardBody>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Average Attendance
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{avgAttendance}%</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Tracked Courses
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{computedRows.length}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Below 80% Threshold
            </p>
            <p className={`mt-1 text-2xl font-bold ${atRiskCount > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              {atRiskCount}
            </p>
          </CardBody>
        </Card>
      </div>

      {computedRows.length === 0 ? (
        <EmptyState
          icon={CalendarCheck}
          title="No attendance records"
          description="Enroll in at least one course from the Courses screen to track class attendance."
        />
      ) : (
        <Card>
          <CardHeader
            title="Course-Wise Attendance"
            subtitle="Use +Attend or +Miss to check how upcoming classes affect your standing"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Attended / Total</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">What-If Simulator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {computedRows.map((row) => (
                  <tr key={row.courseCode} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {row.courseCode} — {row.courseTitle}
                      </p>
                      <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full transition-all ${row.status.barClass}`}
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {row.effTotal === 0 ? (
                        <span className="text-xs text-slate-500">No classes held yet</span>
                      ) : (
                        <>
                          <span className="font-medium">
                            {row.effAttended} / {row.effTotal}
                          </span>
                          {row.delta.total > 0 && (
                            <span className="ml-2 text-xs text-sky-700">
                              (+{row.delta.attended} / +{row.delta.total} sim)
                            </span>
                          )}
                        </>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <Badge variant={row.status.variant} dot>
                        {row.pct}% • {row.status.label}
                      </Badge>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => simulateClass(row.courseCode, true)}
                          className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100"
                        >
                          +Attend
                        </button>
                        <button
                          type="button"
                          onClick={() => simulateClass(row.courseCode, false)}
                          className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100"
                        >
                          +Miss
                        </button>
                        {row.delta.total > 0 && (
                          <button
                            type="button"
                            onClick={() => resetCourseSimulation(row.courseCode)}
                            aria-label={`Reset simulation for ${row.courseCode}`}
                            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default AttendanceScreen;
