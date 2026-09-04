import React from 'react';
import { ROADMAP_STEPS } from '../data/iccData';

export const RoadmapSection: React.FC = () => {
  return (
    <section className="w-full py-16 lg:py-24 bg-[#101c2f] text-[#ffffff] relative overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#775a00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#d6e3ff]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-caps text-xs uppercase text-[#ffdf98] tracking-widest font-bold">
            Curriculum Roadmap
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#ffffff]">
            From Concepts To Confidence
          </h2>
          <p className="font-body-md text-[#ecf0ff]/80">
            Our structured five-phase cycle guides students from fundamental theories to competitive triumph.
          </p>
        </div>

        {/* Connected Flow Diagram / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {ROADMAP_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#d6e3ff]/10 p-6 rounded-lg backdrop-blur-sm relative flex flex-col justify-between border border-[#d6e3ff]/15 hover:border-[#ffdf98]/40 transition-all hover:bg-[#d6e3ff]/15"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-xs text-[#ffdf98] font-bold">
                    {step.phase}
                  </span>
                  <span className="text-[10px] text-[#79849c] font-mono">0{idx + 1}</span>
                </div>

                <div className="w-11 h-11 rounded-full bg-[#fece57] text-[#251a00] flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-[22px]">
                    {step.icon}
                  </span>
                </div>

                <h4 className="font-headline-sm text-lg text-[#ffffff] font-bold">
                  {step.title}
                </h4>

                <p className="text-body-sm text-[#ecf0ff]/75 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
