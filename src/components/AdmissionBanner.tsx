import React from 'react';
import { CONTACT_INFO } from '../data/iccData';

interface AdmissionBannerProps {
  onOpenEnquiry: () => void;
}

export const AdmissionBanner: React.FC<AdmissionBannerProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="w-full bg-[#101c2f] text-[#ffffff] py-16 relative overflow-hidden border-y border-[#775a00]/30">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center lg:text-left max-w-2xl">
          <span className="font-label-caps text-xs text-[#ffdf98] uppercase tracking-widest block font-bold">
            Admissions Open • Session 2026-27
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#ffffff]">
            Ready To Begin Your Preparation?
          </h2>
          <p className="font-body-md text-[#ecf0ff]/85">
            Connect with ICC and find the right preparation program for your academic or competitive exam goals.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
          <button
            id="banner-enquire-btn"
            onClick={onOpenEnquiry}
            className="inline-flex items-center justify-center px-8 py-3 bg-[#fece57] text-[#251a00] font-label-caps uppercase tracking-wider rounded shadow-md hover:bg-[#ffdf98] active:scale-95 transition-all font-bold text-xs cursor-pointer"
          >
            ENQUIRE NOW
          </button>
          <a
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#d6e3ff]/20 text-[#ffffff] font-label-caps uppercase tracking-wider rounded hover:bg-[#d6e3ff]/30 transition-all font-bold text-xs border border-[#d6e3ff]/30"
            href={`tel:${CONTACT_INFO.phone}`}
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>CALL ICC ({CONTACT_INFO.phone})</span>
          </a>
        </div>
      </div>
    </section>
  );
};
