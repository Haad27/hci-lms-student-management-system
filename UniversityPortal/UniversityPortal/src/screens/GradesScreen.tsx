import React from 'react';
import { usePortal } from '../context/PortalContext';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const GradesScreen: React.FC = () => {
  const { grades } = usePortal();

  return (
    <div className="space-y-4">
      <Card>
        <CardBody className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-8">
            <div>
              <p className="text-xs font-medium text-slate-500">Semester GPA (SGPA)</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">3.67 / 4.00</p>
            </div>
            <div className="hidden h-10 w-px bg-slate-200 sm:block" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-slate-500">Cumulative GPA (CGPA)</p>
              <p className="mt-1 text-2xl font-bold text-blue-700">3.74 / 4.00</p>
            </div>
          </div>
          <Badge variant="success">Good Academic Standing</Badge>
        </CardBody>
      </Card>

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
              {grades.map((g) => {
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
