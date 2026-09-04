import React from 'react';
import { FACULTY_MEMBERS } from '../data/iccData';

export const FacultySection: React.FC = () => {
  return (
    <section id="faculty" className="w-full py-16 lg:py-24 bg-[#f0f3ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            Academic Directorate
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            Meet Our Faculty
          </h2>
          <p className="font-body-md text-[#45474d]">
            Dedicated educators guiding students to their peak academic potential with
            conceptual clarity and seasoned mentorship.
          </p>
        </div>

        {/* 4 Faculty Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY_MEMBERS.map((faculty) => (
            <div
              key={faculty.id}
              className="bg-[#ffffff] p-6 rounded-lg shadow-sm hover:shadow-md transition-all space-y-4 border border-[#e2e8f0] hover:border-[#775a00]/40 group"
            >
              <div className="w-full h-48 bg-[#e8eeff] rounded-lg flex flex-col items-center justify-center text-[#45474d] group-hover:bg-[#dfe8ff] transition-colors">
                <span className="material-symbols-outlined text-[52px] text-[#75777d]">
                  school
                </span>
                <span className="font-label-caps text-[10px] text-[#45474d] uppercase mt-2 font-bold">
                  Academic Portrait Placeholder
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="font-label-caps text-xs uppercase text-[#775a00] font-bold block">
                  [{faculty.department}]
                </span>
                <h4 className="font-headline-sm text-lg text-[#0d1c32] font-semibold">
                  [{faculty.name}]
                </h4>
                <p className="text-body-sm text-[#0d1c32] font-medium text-xs">
                  [{faculty.qualification}]
                </p>
                <p className="text-body-sm text-[#45474d] text-xs">
                  [{faculty.experience}]
                </p>
                <p className="text-xs text-[#775a00] pt-1 italic">
                  Focus: {faculty.specialization}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
