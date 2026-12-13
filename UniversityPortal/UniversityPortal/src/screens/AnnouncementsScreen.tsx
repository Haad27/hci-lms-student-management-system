import React, { useState } from 'react';
import { Bell, Bookmark, Calendar, Check, Search } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Announcement } from '../types/portal';
import { Card, CardBody } from '../components/ui/Card';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';

type CategoryFilter = 'All' | 'Academic' | 'Exam' | 'Campus' | 'Bookmarked';

const CATEGORY_VARIANT: Record<Announcement['category'], BadgeVariant> = {
  Academic: 'primary',
  Exam: 'danger',
  Campus: 'info',
};

export const AnnouncementsScreen: React.FC = () => {
  const {
    announcements,
    markAnnouncementRead,
    toggleAnnouncementRead,
    toggleAnnouncementBookmark,
  } = usePortal();

  const [category, setCategory] = useState<CategoryFilter>('All');
  const [search, setSearch] = useState('');
  const [activeNotice, setActiveNotice] = useState<Announcement | null>(null);

  const unreadCount = announcements.filter((a) => !a.isRead).length;

  const filtered = announcements.filter((notice) => {
    const matchesCategory =
      category === 'All'
        ? true
        : category === 'Bookmarked'
        ? Boolean(notice.isBookmarked)
        : notice.category === category;

    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      notice.title.toLowerCase().includes(q) ||
      notice.body.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const handleOpenNotice = (notice: Announcement) => {
    markAnnouncementRead(notice.id);
    setActiveNotice({ ...notice, isRead: true });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-semibold text-slate-900">Announcements</h1>
            {unreadCount > 0 && (
              <Badge variant="primary" dot>
                {unreadCount} Unread
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Search official notices, filter by category, and bookmark important updates.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search notices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter announcements">
        {(['All', 'Academic', 'Exam', 'Campus', 'Bookmarked'] as CategoryFilter[]).map((tab) => {
          const active = category === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No matching announcements"
          description="Try clearing your search keyword or switching to another category."
          action={{
            label: 'Reset Filters',
            onClick: () => {
              setCategory('All');
              setSearch('');
            },
          }}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((notice) => (
            <Card
              key={notice.id}
              className={!notice.isRead ? 'border-l-4 border-l-blue-700' : undefined}
            >
              <CardBody className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={CATEGORY_VARIANT[notice.category]}>
                      {notice.category}
                    </Badge>
                    {!notice.isRead && <Badge variant="warning">Unread</Badge>}
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {notice.date}
                    </span>
                  </div>

                  <h2 className="text-base font-semibold text-slate-900">{notice.title}</h2>
                  <p className="line-clamp-2 text-sm text-slate-600">{notice.body}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleAnnouncementBookmark(notice.id)}
                    aria-label={notice.isBookmarked ? 'Remove bookmark' : 'Bookmark notice'}
                    title={notice.isBookmarked ? 'Remove bookmark' : 'Bookmark notice'}
                    className={`rounded-lg border p-2 transition-colors ${
                      notice.isBookmarked
                        ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={notice.isBookmarked ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleAnnouncementRead(notice.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {notice.isRead ? 'Mark Unread' : 'Mark Read'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenNotice(notice)}
                    className="rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white shadow-xs hover:bg-blue-800"
                  >
                    Read Notice
                  </button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {/* Notice Reader Modal */}
      <Modal
        open={Boolean(activeNotice)}
        onClose={() => setActiveNotice(null)}
        title={activeNotice?.title ?? ''}
        subtitle={
          activeNotice
            ? `${activeNotice.category} Notice • Published ${activeNotice.date}`
            : undefined
        }
      >
        {activeNotice && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-700">{activeNotice.body}</p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  toggleAnnouncementBookmark(activeNotice.id);
                  setActiveNotice((prev) =>
                    prev ? { ...prev, isBookmarked: !prev.isBookmarked } : null
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={activeNotice.isBookmarked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {activeNotice.isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AnnouncementsScreen;
