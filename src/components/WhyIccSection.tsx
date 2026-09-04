import React from 'react';
import { WHY_ICC_FEATURES } from '../data/iccData';

export const WhyIccSection: React.FC = () => {
  return (
    <section id="why-icc" className="w-full py-16 lg:py-24 bg-[#f9f9ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            The ICC Distinction
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            Why Choose ICC?
          </h2>
          <p className="font-body-md text-[#45474d]">
            Six foundational pillars that separate disciplined mentorship from routine coaching centers.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_ICC_FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="bg-[#f0f3ff] p-8 rounded-lg shadow-sm hover:shadow-md transition-all space-y-3 border border-[#dfe8ff] hover:border-[#775a00]/30 group"
            >
              <span className="font-label-caps text-xs text-[#775a00] font-bold block tracking-wider">
                {feature.step}
              </span>
              <h3 className="font-headline-sm text-xl text-[#0d1c32] font-semibold group-hover:text-[#775a00] transition-colors">
                {feature.title}
              </h3>
              <p className="text-body-sm text-[#45474d] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
