import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { Announcement } from '../types/portal';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

export const AnnouncementsScreen: React.FC = () => {
  const { announcements } = usePortal();
  const [selected, setSelected] = useState<Announcement | null>(null);

  return (
    <div className="space-y-4">
      <Card>
        <div className="divide-y divide-slate-100">
          {announcements.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="info">{item.category}</Badge>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">{item.title}</p>
              </div>
              <span className="text-xs font-medium text-blue-700">Read Notice</span>
            </button>
          ))}
        </div>
      </Card>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={selected ? `${selected.category} • ${selected.date}` : undefined}
      >
        {selected && <p className="text-sm leading-relaxed text-slate-700">{selected.body}</p>}
      </Modal>
    </div>
  );
};
