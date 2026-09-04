import React from 'react';
import { TRUST_METRICS } from '../data/iccData';

export const TrustBar: React.FC = () => {
  return (
    <section id="trust-bar" className="w-full bg-[#f0f3ff] shadow-sm py-8 relative z-20">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {TRUST_METRICS.map((metric, index) => {
            const isSecondary = metric.color === 'secondary';
            return (
              <div
                key={index}
                className="bg-[#ffffff] p-5 rounded-lg shadow-sm flex items-center gap-4 border border-[#e2e8f0] hover:border-[#775a00]/30 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    isSecondary
                      ? 'bg-[#ffdf98]/35 text-[#775a00]'
                      : 'bg-[#d6e3ff] text-[#101c2f]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[26px]">
                    {metric.icon}
                  </span>
                </div>
                <div>
                  <div className="font-headline-lg text-2xl lg:text-3xl text-[#0d1c32] font-bold">
                    {metric.value}
                  </div>
                  <div className="font-label-caps text-xs text-[#45474d] uppercase tracking-wider font-semibold">
                    {metric.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
