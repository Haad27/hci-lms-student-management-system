import React, { useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Assignment, AssignmentStatus } from '../types/portal';
import { Card } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';

const FILTERS: ('all' | AssignmentStatus)[] = ['all', 'pending', 'submitted', 'graded'];

const STATUS_BADGE: Record<AssignmentStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: 'Pending', variant: 'warning' },
  submitted: { label: 'Submitted', variant: 'info' },
  graded: { label: 'Graded', variant: 'success' },
};

export const AssignmentsScreen: React.FC = () => {
  const { assignments, submitAssignment } = usePortal();
  const [filter, setFilter] = useState<'all' | AssignmentStatus>('all');
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const visible =
    filter === 'all' ? assignments : assignments.filter((a) => a.status === filter);

  const handleMarkSubmitted = (id: string) => {
    submitAssignment(id);
    setConfirmSubmit(false);
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status: 'submitted' } : prev));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium capitalize transition-colors ${
                active
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No assignments found"
          description="There are no assignments matching the selected status filter."
        />
      ) : (
        <Card>
          <div className="divide-y divide-slate-100">
            {visible.map((item) => {
              const badge = STATUS_BADGE[item.status];
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-blue-700">{item.courseCode}</span>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">Due: {item.dueDate}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmSubmit(false);
                      setSelected(item);
                    }}
                    className="rounded-lg border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => {
          setConfirmSubmit(false);
          setSelected(null);
        }}
        title={selected?.title ?? ''}
        subtitle={selected ? `${selected.courseCode} • Due ${selected.dueDate}` : undefined}
      >
        {selected && (
          <div className="space-y-4 text-sm text-slate-700">
            <div>
              <h4 className="font-semibold text-slate-900">Instructions</h4>
              <p className="mt-1 leading-relaxed text-slate-600">{selected.instructions}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <Badge variant={STATUS_BADGE[selected.status].variant}>
                {STATUS_BADGE[selected.status].label}
              </Badge>

              {selected.status === 'pending' && !confirmSubmit && (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Mark as Submitted
                </button>
              )}

              {selected.status === 'pending' && confirmSubmit && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-600">Submit this assignment?</span>
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(false)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkSubmitted(selected.id)}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Confirm Submission
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
