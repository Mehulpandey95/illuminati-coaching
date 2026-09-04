import React from 'react';

interface PolicyModalProps {
  title: string | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ title, onClose }) => {
  if (!title) return null;

  const getContent = () => {
    switch (title) {
      case 'Terms of Admission':
        return (
          <>
            <p>
              Admission to Illuminati Coaching Classes (ICC) is subject to academic evaluation and seat availability. Batches are kept deliberately sized to ensure mentor accessibility.
            </p>
            <p>
              Fees once deposited are non-refundable and non-transferable according to institutional guidelines. Class schedules and batch timings are determined by the academic directorate to maintain optimum course progression.
            </p>
            <p>
              Students are required to maintain a minimum of 85% attendance across lecture sessions, weekly tests, and doubts clinics to retain test series access.
            </p>
          </>
        );
      case 'Privacy Statement':
        return (
          <>
            <p>
              Illuminati Coaching Classes respects the privacy of students and parents. Contact information collected through our academic enquiry portal is used solely for counselling and admissions communication.
            </p>
            <p>
              We do not share, sell, or disclose personal data or student contact information to third-party telemarketers or external entities.
            </p>
            <p>
              Academic test results, ranks, and percentiles may be archived for internal performance analytics and merit recognitions with parental consent.
            </p>
          </>
        );
      case 'Student Code of Conduct':
        return (
          <>
            <p>
              At ICC Bhopal, we foster a disciplined, supportive, and motivating academic atmosphere. Students are expected to uphold highest standards of integrity, punctuality, and mutual respect.
            </p>
            <p>
              Classroom electronics: Mobile phones must remain switched off or on silent mode during instructional lectures and mock test sessions.
            </p>
            <p>
              Academic honesty during simulated examinations is strictly audited to ensure realistic ranking calibration.
            </p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101c2f]/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#ffffff] rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] relative space-y-4 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-[#75777d] hover:text-[#0d1c32] p-1 rounded-full hover:bg-[#f0f3ff] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div className="space-y-1 pr-6">
          <span className="font-label-caps text-xs text-[#775a00] uppercase tracking-widest font-bold">
            Institutional Policy
          </span>
          <h3 className="font-headline-sm text-2xl text-[#0d1c32] font-bold">
            {title}
          </h3>
        </div>

        <div className="space-y-3 text-sm text-[#45474d] leading-relaxed border-t border-[#f0f3ff] pt-3">
          {getContent()}
        </div>

        <div className="pt-3 border-t border-[#e2e8f0] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#101c2f] text-[#ffffff] font-label-caps uppercase rounded text-xs font-bold hover:bg-[#000000] cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
