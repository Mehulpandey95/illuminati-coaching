import React, { useState } from 'react';
import { COURSES_DATA } from '../data/iccData';
import { Course } from '../types';
import { CourseModal } from './CourseModal';

interface CoursesSectionProps {
  onEnquireCourse: (courseName: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onEnquireCourse }) => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <section id="courses" className="w-full py-16 lg:py-24 bg-[#f0f3ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            Academic Portfolio
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            Programs For Every Ambition
          </h2>
          <p className="font-body-md text-[#45474d]">
            Curated curriculums engineered for competitive edge, foundational clarity, and
            sustained academic mastery.
          </p>
        </div>

        {/* 10 Comprehensive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {COURSES_DATA.map((course) => {
            const isWide = course.span ? course.span : '';
            return (
              <div
                key={course.id}
                className={`bg-[#ffffff] p-6 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between border border-[#e2e8f0] hover:border-[#775a00]/40 group ${isWide}`}
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded bg-[#e8eeff] flex items-center justify-center text-[#775a00] group-hover:bg-[#fece57]/30 transition-colors">
                    <span className="material-symbols-outlined text-[24px]">
                      {course.icon}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-label-caps text-[11px] uppercase text-[#775a00] tracking-widest font-bold block">
                      {course.wing}
                    </span>
                    <h3 className="font-headline-sm text-lg text-[#0d1c32] font-semibold">
                      {course.title}
                    </h3>
                  </div>

                  <p className="text-body-sm text-[#45474d] leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="pt-4 mt-auto flex items-center justify-between border-t border-[#f0f3ff]">
                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="font-label-caps text-xs uppercase tracking-wider text-[#775a00] inline-flex items-center gap-1 hover:text-[#0d1c32] transition-colors font-bold cursor-pointer"
                  >
                    <span>{course.id === 'foundation' ? 'Enquire For 2026-27' : 'Learn More'}</span>
                    <span className="material-symbols-outlined text-[14px]">
                      arrow_forward
                    </span>
                  </button>

                  <button
                    onClick={() => onEnquireCourse(course.title)}
                    className="text-xs text-[#79849c] hover:text-[#0d1c32] font-medium"
                    title="Quick Enquiry"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Detail Modal */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnquireNow={(cName) => {
          setSelectedCourse(null);
          onEnquireCourse(cName);
        }}
      />
    </section>
  );
};
