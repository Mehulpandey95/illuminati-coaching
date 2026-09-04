import React, { useState } from 'react';
import { RESULTS_DATA } from '../data/iccData';

export const ResultsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All Results');

  const tabs = [
    'All Results',
    'JEE',
    'NEET',
    'CUET',
    'CLAT',
    'NDA',
    'School Results',
  ];

  const filteredResults =
    activeTab === 'All Results'
      ? RESULTS_DATA
      : RESULTS_DATA.filter((r) => r.category === activeTab);

  return (
    <section id="results" className="w-full py-16 lg:py-24 bg-[#f9f9ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
              Academic Ledger
            </span>
            <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
              Success Is Built Through Consistent Preparation.
            </h2>
            <p className="font-body-md text-[#45474d]">
              Documented milestones of ICC aspirants across national competitive entrance and board evaluations.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 font-label-caps uppercase tracking-wider text-[#775a00] hover:text-[#0d1c32] transition-colors shrink-0 font-bold text-xs"
          >
            <span>View All Results</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 pb-2" id="result-tabs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded font-label-caps uppercase tracking-wider text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#101c2f] text-[#ffffff] shadow-sm font-bold'
                    : 'bg-[#f0f3ff] text-[#45474d] hover:text-[#0d1c32] hover:bg-[#e8eeff]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredResults.map((result) => (
            <div
              key={result.id}
              className="bg-[#ffffff] p-6 rounded-lg shadow-sm hover:shadow-md transition-all space-y-4 border border-[#e2e8f0] hover:border-[#775a00]/40"
            >
              <div className="w-full h-44 bg-[#f0f3ff] rounded-lg flex flex-col items-center justify-center text-[#45474d] p-4 text-center border border-[#dfe8ff]">
                <span className="material-symbols-outlined text-[48px] text-[#75777d]">
                  account_circle
                </span>
                <span className="font-label-caps text-[10px] text-[#45474d] uppercase mt-2 font-bold">
                  Actual ICC Topper Photo Placeholder
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="font-label-caps text-xs uppercase text-[#775a00] font-bold block">
                  [{result.examLabel}]
                </span>
                <h4 className="font-headline-sm text-lg text-[#0d1c32] font-semibold">
                  [{result.studentName}]
                </h4>
                <p className="font-subheading-md text-[#101c2f] font-bold text-[15px]">
                  [{result.scoreRank}]
                </p>
                <p className="text-body-sm text-[#75777d] text-xs">
                  [{result.batchYear}]
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
