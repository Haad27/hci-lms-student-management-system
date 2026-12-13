import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  FileText,
  Paperclip,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Assignment, AssignmentStatus } from '../types/portal';
import { Card, CardBody } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';

type FilterTab = 'all' | AssignmentStatus;

const STATUS_META: Record<AssignmentStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: 'Pending', variant: 'warning' },
  submitted: { label: 'Submitted', variant: 'info' },
  graded: { label: 'Graded', variant: 'success' },
};

const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.zip', '.pptx'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function formatDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function isPastDue(dueDate: string): boolean {
  const parsed = new Date(dueDate).getTime();
  return !Number.isNaN(parsed) && Date.now() > parsed;
}

export const AssignmentsScreen: React.FC = () => {
  const { assignments, submitAssignment, withdrawSubmission } = usePortal();

  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [detailTarget, setDetailTarget] = useState<Assignment | null>(null);
  const [submitTarget, setSubmitTarget] = useState<Assignment | null>(null);
  const [withdrawTarget, setWithdrawTarget] = useState<Assignment | null>(null);

  // Submission form state
  const [fileName, setFileName] = useState('');
  const [submissionLink, setSubmissionLink] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const filtered =
    activeTab === 'all'
      ? assignments
      : assignments.filter((a) => a.status === activeTab);

  const counts: Record<FilterTab, number> = {
    all: assignments.length,
    pending: assignments.filter((a) => a.status === 'pending').length,
    submitted: assignments.filter((a) => a.status === 'submitted').length,
    graded: assignments.filter((a) => a.status === 'graded').length,
  };

  const openSubmitModal = (assignment: Assignment) => {
    setSubmitTarget(assignment);
    setFileName(assignment.submission?.fileName ?? '');
    setSubmissionLink(assignment.submission?.submissionLink ?? '');
    setNote(assignment.submission?.note ?? '');
    setFormError('');
  };

  const closeSubmitModal = () => {
    setSubmitTarget(null);
    setFileName('');
    setSubmissionLink('');
    setNote('');
    setFormError('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFormError('');
    if (!file) {
      setFileName('');
      return;
    }

    const lower = file.name.toLowerCase();
    const isValidExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!isValidExt) {
      setFormError(`Unsupported file type. Allowed formats: ${ALLOWED_EXTENSIONS.join(', ')}.`);
      setFileName('');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFormError('File is larger than the 10 MB limit. Please upload a smaller file.');
      setFileName('');
      return;
    }

    setFileName(file.name);
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitTarget) return;

    const cleanLink = submissionLink.trim();
    if (!fileName && !cleanLink) {
      setFormError('Upload an assignment file or provide a submission URL before submitting.');
      return;
    }

    if (cleanLink && !/^https?:\/\/.+/i.test(cleanLink)) {
      setFormError('Submission link must start with http:// or https://.');
      return;
    }

    submitAssignment(submitTarget.id, {
      fileName: fileName || undefined,
      submissionLink: cleanLink || undefined,
      note: note.trim() || undefined,
    });
    closeSubmitModal();
  };

  const submitTargetIsLate = submitTarget ? isPastDue(submitTarget.dueDate) : false;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Assignments</h1>
          <p className="mt-1 text-sm text-slate-600">
            Review assigned dates, track deadlines, upload files, and check submission timestamps.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter assignments by status">
          {(['all', 'pending', 'submitted', 'graded'] as FilterTab[]).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium capitalize transition-colors ${
                  active
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs ${
                    active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {counts[tab]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={`No ${activeTab} assignments`}
          description="There are no assignments matching this status right now."
          action={
            activeTab !== 'all'
              ? { label: 'Show All Assignments', onClick: () => setActiveTab('all') }
              : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((assignment) => {
            const meta = STATUS_META[assignment.status];
            const overdue = assignment.status === 'pending' && isPastDue(assignment.dueDate);
            const submittedLate = Boolean(assignment.submission?.isLate);

            return (
              <Card
                key={assignment.id}
                className={overdue ? 'border-l-4 border-l-rose-600' : undefined}
              >
                <CardBody className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="primary">{assignment.courseCode}</Badge>
                      {overdue ? (
                        <Badge variant="danger" dot>
                          Overdue
                        </Badge>
                      ) : assignment.status === 'submitted' && submittedLate ? (
                        <Badge variant="warning" dot>
                          Submitted Late
                        </Badge>
                      ) : (
                        <Badge variant={meta.variant} dot>
                          {meta.label}
                        </Badge>
                      )}
                    </div>

                    <h2 className="text-base font-semibold text-slate-900">{assignment.title}</h2>
                    <p className="line-clamp-2 text-sm text-slate-600">{assignment.instructions}</p>

                    {/* Given Date/Time and Due Date/Time */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>
                          <strong className="text-slate-700">Given:</strong>{' '}
                          {formatDateTime(assignment.assignedAt)}
                        </span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          overdue ? 'font-medium text-rose-700' : ''
                        }`}
                      >
                        <Clock
                          className={`h-3.5 w-3.5 ${overdue ? 'text-rose-600' : 'text-slate-400'}`}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className={overdue ? 'text-rose-800' : 'text-slate-700'}>
                            Due:
                          </strong>{' '}
                          {formatDateTime(assignment.dueDate)}
                        </span>
                      </span>
                    </div>

                    {/* Clear Post-Submission Date, Time & File Display */}
                    {assignment.submission && (
                      <div
                        className={`mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border px-3 py-2 text-xs ${
                          submittedLate
                            ? 'border-amber-200 bg-amber-50/80 text-amber-900'
                            : 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          {submittedLate ? (
                            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          )}
                          Submitted {submittedLate ? '(Late)' : '(On Time)'}:{' '}
                          {assignment.submission.submittedAt}
                        </span>
                        {assignment.submission.fileName && (
                          <span className="inline-flex items-center gap-1 text-slate-700">
                            <Paperclip className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                            {assignment.submission.fileName}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailTarget(assignment)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      View Details
                    </button>

                    {assignment.status === 'pending' && !overdue && (
                      <button
                        type="button"
                        onClick={() => openSubmitModal(assignment)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-800"
                      >
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        Submit Work
                      </button>
                    )}

                    {assignment.status === 'pending' && overdue && (
                      <button
                        type="button"
                        onClick={() => openSubmitModal(assignment)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-amber-700"
                      >
                        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                        Submit Late
                      </button>
                    )}

                    {assignment.status === 'submitted' && (
                      <>
                        <button
                          type="button"
                          onClick={() => openSubmitModal(assignment)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-100"
                        >
                          {isPastDue(assignment.dueDate) ? 'Resubmit Late' : 'Resubmit'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setWithdrawTarget(assignment)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          Withdraw
                        </button>
                      </>
                    )}
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {/* Assignment Details Modal */}
      <Modal
        open={Boolean(detailTarget)}
        onClose={() => setDetailTarget(null)}
        title={detailTarget?.title ?? ''}
        subtitle={detailTarget ? `${detailTarget.courseCode} Assignment` : undefined}
      >
        {detailTarget && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {detailTarget.status === 'pending' && isPastDue(detailTarget.dueDate) ? (
                <Badge variant="danger" dot>
                  Overdue
                </Badge>
              ) : detailTarget.status === 'submitted' && detailTarget.submission?.isLate ? (
                <Badge variant="warning" dot>
                  Submitted Late
                </Badge>
              ) : (
                <Badge variant={STATUS_META[detailTarget.status].variant} dot>
                  {STATUS_META[detailTarget.status].label}
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 sm:grid-cols-2">
              <div>
                <span className="block font-semibold uppercase tracking-wide text-slate-500">
                  Assigned Date & Time
                </span>
                <span className="mt-0.5 block text-sm font-medium text-slate-900">
                  {formatDateTime(detailTarget.assignedAt)}
                </span>
              </div>
              <div>
                <span className="block font-semibold uppercase tracking-wide text-slate-500">
                  Due Date & Time
                </span>
                <span
                  className={`mt-0.5 block text-sm font-medium ${
                    detailTarget.status === 'pending' && isPastDue(detailTarget.dueDate)
                      ? 'text-rose-700'
                      : 'text-slate-900'
                  }`}
                >
                  {formatDateTime(detailTarget.dueDate)}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Instructions
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {detailTarget.instructions}
              </p>
            </div>

            {detailTarget.submission && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  detailTarget.submission.isLate
                    ? 'border-amber-200 bg-amber-50/70'
                    : 'border-emerald-200 bg-emerald-50/70'
                }`}
              >
                <p
                  className={`font-semibold ${
                    detailTarget.submission.isLate ? 'text-amber-900' : 'text-emerald-900'
                  }`}
                >
                  Submission Receipt ({detailTarget.submission.isLate ? 'Late' : 'On Time'})
                </p>
                <p
                  className={`mt-1 text-xs font-medium ${
                    detailTarget.submission.isLate ? 'text-amber-800' : 'text-emerald-800'
                  }`}
                >
                  Submitted on: {detailTarget.submission.submittedAt}
                </p>
                {detailTarget.submission.fileName && (
                  <p className="mt-2 text-slate-700">
                    <strong>Uploaded File:</strong> {detailTarget.submission.fileName}
                  </p>
                )}
                {detailTarget.submission.submissionLink && (
                  <p className="mt-1 text-slate-700">
                    <strong>Link:</strong>{' '}
                    <a
                      href={detailTarget.submission.submissionLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 underline"
                    >
                      {detailTarget.submission.submissionLink}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </p>
                )}
                {detailTarget.submission.note && (
                  <p className="mt-1 text-slate-700">
                    <strong>Note:</strong> {detailTarget.submission.note}
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDetailTarget(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              {detailTarget.status === 'pending' && (
                <button
                  type="button"
                  onClick={() => {
                    const target = detailTarget;
                    setDetailTarget(null);
                    openSubmitModal(target);
                  }}
                  className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                    isPastDue(detailTarget.dueDate)
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-blue-700 hover:bg-blue-800'
                  }`}
                >
                  {isPastDue(detailTarget.dueDate) ? 'Submit Late' : 'Submit Work'}
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Submit / Submit Late / Resubmit Modal */}
      <Modal
        open={Boolean(submitTarget)}
        onClose={closeSubmitModal}
        title={
          submitTarget?.status === 'submitted'
            ? submitTargetIsLate
              ? 'Resubmit Assignment (Late)'
              : 'Resubmit Assignment'
            : submitTargetIsLate
            ? 'Submit Late Assignment'
            : 'Submit Assignment'
        }
        subtitle={
          submitTarget
            ? `${submitTarget.courseCode} — ${submitTarget.title}`
            : undefined
        }
      >
        <form onSubmit={handleConfirmSubmit} noValidate className="space-y-4">
          {submitTarget && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <p>
                <strong>Given:</strong> {formatDateTime(submitTarget.assignedAt)}
              </p>
              <p className="mt-0.5">
                <strong>Due:</strong> {formatDateTime(submitTarget.dueDate)}
              </p>
            </div>
          )}

          {submitTargetIsLate && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                The due date has passed. Uploading now will record your exact date and time as a{' '}
                <strong>Late Submission</strong>.
              </span>
            </div>
          )}

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="assignment-file-input"
              className="block text-sm font-medium text-slate-700"
            >
              Upload Assignment File{' '}
              <span className="text-xs font-normal text-slate-500">
                (.pdf, .docx, .zip, .pptx • max 10 MB)
              </span>
            </label>
            <input
              id="assignment-file-input"
              type="file"
              accept=".pdf,.docx,.zip,.pptx"
              onChange={handleFileChange}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-blue-700 hover:file:bg-blue-100"
            />
            {fileName && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                Selected file: {fileName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="assignment-url-input"
              className="block text-sm font-medium text-slate-700"
            >
              Or Paste GitHub / Drive Link
            </label>
            <input
              id="assignment-url-input"
              type="url"
              placeholder="https://github.com/username/project"
              value={submissionLink}
              onChange={(e) => {
                setSubmissionLink(e.target.value);
                setFormError('');
              }}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="assignment-note-input"
              className="block text-sm font-medium text-slate-700"
            >
              Student Comment <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <textarea
              id="assignment-note-input"
              rows={3}
              placeholder="Add any short note for your instructor..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeSubmitModal}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-xs ${
                submitTargetIsLate
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-blue-700 hover:bg-blue-800'
              }`}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              {submitTargetIsLate ? 'Confirm Late Submission' : 'Confirm Submission'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Withdraw Confirmation Modal */}
      <Modal
        open={Boolean(withdrawTarget)}
        onClose={() => setWithdrawTarget(null)}
        title="Withdraw Submission?"
        subtitle={withdrawTarget ? `${withdrawTarget.courseCode} — ${withdrawTarget.title}` : undefined}
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            This will remove your uploaded file record and return the assignment to{' '}
            <strong>Pending</strong>.{' '}
            {withdrawTarget && isPastDue(withdrawTarget.dueDate)
              ? 'Because the deadline has passed, resubmitting will be marked as a late submission.'
              : 'You can upload a new version before the due date.'}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setWithdrawTarget(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Keep Submission
            </button>
            <button
              type="button"
              onClick={() => {
                if (withdrawTarget) {
                  withdrawSubmission(withdrawTarget.id);
                  setWithdrawTarget(null);
                }
              }}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            >
              Yes, Withdraw
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AssignmentsScreen;
