import React from 'react';
import { ICC_ASSETS } from '../data/iccData';

interface AboutSectionProps {
  onDiscoverCourses: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onDiscoverCourses }) => {
  return (
    <section id="about-icc" className="w-full py-16 lg:py-24 bg-[#f9f9ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Image Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-[#e8eeff] rounded-xl p-2 shadow-md">
              <img
                alt="Classroom Instruction at Illuminati Coaching Classes"
                className="w-full h-80 lg:h-[460px] object-cover rounded"
                src={ICC_ASSETS.aboutClassroom}
              />
              <div className="absolute bottom-6 left-6 right-6 bg-[#101c2f]/95 backdrop-blur-md p-4 rounded-lg text-[#ffffff] shadow-xl border border-[#775a00]/30">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-label-caps text-xs uppercase text-[#ffdf98] tracking-widest block font-semibold">
                      Accredited Legacy
                    </span>
                    <p className="font-headline-sm text-lg font-bold">
                      Estd. 2015 • Bhopal
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-[#ffdf98] text-[32px]">
                    workspace_premium
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest block font-bold">
                Institution Profile
              </span>
              <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
                Illuminati Coaching Classes
              </h2>
              <p className="font-subheading-md text-[#775a00] italic">
                Where Preparation Meets Excellence.
              </p>
            </div>

            <div className="space-y-4 text-[#45474d] leading-relaxed text-[15px]">
              <p>
                Founded in 2015 in Bhopal, Madhya Pradesh,{' '}
                <strong className="text-[#0d1c32] font-semibold">
                  Illuminati Coaching Classes (ICC)
                </strong>{' '}
                stands as one of Central India's foremost centers for structured competitive exam
                preparation and secondary school education.
              </p>
              <p>
                We believe that genuine competitive readiness is built through disciplined pedagogy,
                conceptual mastery, and relentless mentor accessibility. Instead of crowded,
                impersonal auditoriums, ICC fosters a high-engagement educational space where each
                aspirant's analytical depth and mental resolve are refined systematically.
              </p>
              <p>
                With dedicated faculty specializing in engineering, medicine, management, civil defense,
                and secondary board curricula, ICC equips students with strategic problem-solving
                techniques, curated study materials, and recurring national-level assessment modules.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-[#0d1c32]">
                <span className="material-symbols-outlined text-[#775a00] text-[22px]">
                  location_on
                </span>
                <span className="font-subheading-md text-[15px] font-semibold">
                  Bhopal, Madhya Pradesh
                </span>
              </div>
              <button
                onClick={onDiscoverCourses}
                className="inline-flex items-center gap-1.5 font-label-caps uppercase tracking-wider text-[#775a00] hover:text-[#0d1c32] transition-colors font-bold text-xs cursor-pointer"
              >
                <span>DISCOVER ICC COURSES</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
