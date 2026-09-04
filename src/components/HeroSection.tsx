import React from 'react';
import { ICC_ASSETS } from '../data/iccData';

interface HeroSectionProps {
  onExploreCourses: () => void;
  onOpenEnquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCourses,
  onOpenEnquiry,
}) => {
  const curriculums = [
    'IIT-JEE',
    'NEET',
    'CUET',
    'CLAT',
    'NDA',
    'CDS',
    'IPMAT',
    'COMMERCE',
  ];

  return (
    <section
      id="home"
      className="relative w-full bg-[#101c2f] text-[#ffffff] py-12 lg:py-20 overflow-hidden"
    >
      {/* Atmospheric Ambient Glows */}
      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-[#775a00]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#d6e3ff]/10 blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Institutional Verified Crest Ribbon */}
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#d6e3ff]/10 backdrop-blur-md border border-[#d6e3ff]/15">
              <div className="w-6 h-6 rounded-full bg-[#fece57] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#251a00] text-[14px]">
                  verified
                </span>
              </div>
              <span className="font-label-caps text-[#ffdf98] uppercase tracking-wider text-xs font-semibold">
                ★ 4.7 Google Rating • 141+ Verified Reviews
              </span>
            </div>

            {/* Main Hero Headline */}
            <div className="space-y-3">
              <h1 className="font-headline-display text-3xl sm:text-4xl lg:text-[54px] text-[#ffffff] tracking-tight leading-[1.15]">
                Shape Your Future With{' '}
                <span className="text-[#ffdf98] italic font-serif">
                  The Right Guidance.
                </span>
              </h1>
              <p className="font-body-lg text-[#ecf0ff]/90 max-w-2xl leading-relaxed text-base sm:text-lg pt-1">
                Focused preparation, expert guidance, and a disciplined learning environment for
                academic excellence and premier competitive examinations in Bhopal.
              </p>
            </div>

            {/* Academic Exam Category Chips */}
            <div className="pt-2">
              <p className="font-label-caps text-[#79849c] uppercase tracking-widest pb-2 text-xs font-semibold">
                Premier Curriculums
              </p>
              <div className="flex flex-wrap gap-2 items-center">
                {curriculums.map((curr, idx) => (
                  <React.Fragment key={curr}>
                    <button
                      onClick={onExploreCourses}
                      className="px-3 py-1 bg-[#d6e3ff]/20 hover:bg-[#d6e3ff]/30 text-[#ffdf98] rounded font-label-caps text-xs transition-colors cursor-pointer"
                    >
                      {curr}
                    </button>
                    {idx < curriculums.length - 1 && (
                      <span className="text-[#79849c] text-xs font-bold">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                id="hero-explore-courses-btn"
                onClick={onExploreCourses}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#fece57] text-[#251a00] font-label-caps tracking-widest uppercase rounded shadow-lg hover:bg-[#ffdf98] active:scale-95 transition-all font-bold text-xs cursor-pointer"
              >
                <span>EXPLORE COURSES</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_downward
                </span>
              </button>
              <button
                id="hero-enquire-btn"
                onClick={onOpenEnquiry}
                className="inline-flex items-center justify-center px-7 py-3 bg-[#d6e3ff]/20 hover:bg-[#d6e3ff]/30 text-[#ffffff] font-label-caps tracking-widest uppercase rounded transition-all font-bold text-xs cursor-pointer border border-[#d6e3ff]/30"
              >
                ENQUIRE NOW
              </button>
            </div>
          </div>

          {/* Right Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            {/* Institutional Image Card with layered crest */}
            <div className="relative bg-[#ffffff]/5 rounded-xl p-2 backdrop-blur-sm shadow-2xl border border-[#ffffff]/10">
              <img
                alt="ICC Illuminati Coaching Classes Smart Classroom Bhopal"
                className="w-full h-80 lg:h-[420px] object-cover rounded shadow-md"
                src={ICC_ASSETS.heroClassroom}
              />

              {/* Corner Crest Floating Inset */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-[#101c2f] p-3 rounded-lg shadow-2xl flex items-center gap-3 border border-[#775a00]/40">
                <img
                  alt="ICC Official Crest Emblem"
                  className="h-12 sm:h-14 w-auto object-contain"
                  src={ICC_ASSETS.officialCrest}
                />
                <div>
                  <span className="block font-label-caps text-[10px] uppercase text-[#ffdf98] tracking-widest font-semibold">
                    Academic Excellence
                  </span>
                  <span className="font-headline-sm text-base sm:text-lg text-[#ffffff] font-bold">
                    ICC Bhopal
                  </span>
                </div>
              </div>

              {/* Experience Floating Pill */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#fece57] text-[#251a00] px-3.5 py-1.5 rounded shadow-lg font-label-caps tracking-wider flex items-center gap-1.5 text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">school</span>
                <span>FOUNDED 2015</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
