import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Course } from '../types/portal';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

export const CoursesScreen: React.FC = () => {
  const { courses } = usePortal();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardBody className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">{course.code}</Badge>
                  <span className="text-xs text-slate-500">{course.credits} Credits</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-slate-900">{course.title}</h3>
                <p className="mt-1 text-sm text-slate-600">Instructor: {course.instructor}</p>
                <p className="mt-0.5 text-xs text-slate-500">{course.schedule}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  View Details
                </button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Modal
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse ? `${selectedCourse.code} — ${selectedCourse.title}` : ''}
        subtitle={selectedCourse ? `Instructor: ${selectedCourse.instructor}` : undefined}
      >
        {selectedCourse && (
          <div className="space-y-4 text-sm text-slate-700">
            <p>{selectedCourse.description}</p>
            <div className="rounded-lg bg-slate-50 p-3.5 text-xs text-slate-600">
              <p>
                <span className="font-semibold text-slate-800">Schedule:</span> {selectedCourse.schedule}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-slate-800">Email:</span> {selectedCourse.email}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-slate-800">Credits:</span> {selectedCourse.credits}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Course Resources</h4>
              <ul className="mt-2 space-y-1.5">
                {selectedCourse.resources.map((res) => (
                  <li key={res} className="flex items-center gap-2 text-slate-600">
                    <FileText className="h-4 w-4 text-blue-700" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
