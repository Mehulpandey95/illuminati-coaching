import React from 'react';
import { Course } from '../types';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onEnquireNow: (courseName: string) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  course,
  onClose,
  onEnquireNow,
}) => {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101c2f]/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#ffffff] rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] relative space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-[#75777d] hover:text-[#0d1c32] p-1 rounded-full hover:bg-[#f0f3ff] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        {/* Header Badge & Title */}
        <div className="space-y-2 pr-8">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#fece57]/30 text-[#775a00] font-label-caps text-xs font-bold uppercase">
              {course.wing}
            </span>
            <span className="text-xs text-[#75777d]">• Session 2026-27</span>
          </div>
          <h3 className="font-headline-md text-2xl text-[#0d1c32] font-bold">
            {course.title}
          </h3>
          <p className="text-sm text-[#45474d] leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-[#f0f3ff] rounded-lg border border-[#d6e3ff]">
          <div>
            <span className="font-label-caps text-[11px] text-[#775a00] uppercase block font-semibold">
              Eligibility
            </span>
            <p className="text-xs font-medium text-[#0d1c32] mt-0.5">
              {course.eligibility}
            </p>
          </div>
          <div>
            <span className="font-label-caps text-[11px] text-[#775a00] uppercase block font-semibold">
              Duration
            </span>
            <p className="text-xs font-medium text-[#0d1c32] mt-0.5">
              {course.duration}
            </p>
          </div>
          <div>
            <span className="font-label-caps text-[11px] text-[#775a00] uppercase block font-semibold">
              Batches
            </span>
            <p className="text-xs font-medium text-[#0d1c32] mt-0.5">
              {course.batchTimings}
            </p>
          </div>
        </div>

        {/* Curriculum Highlights */}
        <div className="space-y-2">
          <h4 className="font-label-caps text-xs uppercase text-[#0d1c32] tracking-wider font-bold">
            Key Academic Highlights
          </h4>
          <ul className="space-y-2">
            {course.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#45474d]">
                <span className="material-symbols-outlined text-[#775a00] text-[18px] shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modal Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-[#e2e8f0]">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 text-sm text-[#45474d] hover:text-[#0d1c32] font-semibold cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onEnquireNow(course.title);
            }}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#fece57] text-[#251a00] font-label-caps uppercase tracking-wider rounded font-bold shadow hover:bg-[#ffdf98] transition-all text-xs cursor-pointer"
          >
            Enquire for this Program
          </button>
        </div>
      </div>
    </div>
  );
};
