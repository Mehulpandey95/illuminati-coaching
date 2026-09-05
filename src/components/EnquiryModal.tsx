import React, { useState, useEffect } from 'react';
import { CONTACT_INFO } from '../data/iccData';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledCourse?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  prefilledCourse,
}) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [program, setProgram] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledCourse) {
      setProgram(prefilledCourse);
    }
  }, [prefilledCourse]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !phoneNumber || !studentClass || !program) {
      alert('Please fill all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
  'https://illuminati-coaching-production.up.railway.app/api/enquiries',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: fullName,
            phone: phoneNumber,
            email: '',
            course: program,
            message: `${studentClass} - ${message}`,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to submit enquiry'
        );
      }

      // PostgreSQL save successful
      setSubmitted(true);

    } catch (error) {
      console.error('Enquiry submission error:', error);

      alert(
        'Unable to submit your enquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101c2f]/75 backdrop-blur-sm animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="bg-[#ffffff] rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#e2e8f0] relative space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-[#75777d] hover:text-[#0d1c32] p-1 rounded-full hover:bg-[#f0f3ff] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">
            close
          </span>
        </button>

        <div className="space-y-1 pr-6">
          <span className="font-label-caps text-xs text-[#775a00] uppercase tracking-widest font-bold">
            Admissions 2026-27 Desk
          </span>

          <h3 className="font-headline-sm text-2xl text-[#0d1c32] font-bold">
            Academic Counselling Enquiry
          </h3>

          <p className="text-xs text-[#45474d]">
            Directly connect with senior academic counsellors at ICC Bhopal.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 bg-[#f0f3ff] rounded-lg text-center space-y-3 border border-[#d6e3ff]">
            <div className="w-12 h-12 rounded-full bg-[#fece57] text-[#251a00] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[28px]">
                check
              </span>
            </div>

            <h4 className="font-headline-sm text-lg text-[#0d1c32] font-bold">
              Enquiry Submitted!
            </h4>

            <p className="text-sm text-[#45474d]">
              Thank you,{' '}
              <strong className="text-[#0d1c32]">
                {fullName}
              </strong>
              . An advisor will contact you at{' '}
              <strong className="text-[#0d1c32]">
                {phoneNumber}
              </strong>{' '}
              within 24 hours.
            </p>

            <div className="pt-2">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#fece57] text-[#251a00] font-label-caps uppercase rounded font-bold text-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Student Name */}
            <div className="space-y-1">
              <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                Student Full Name *
              </label>

              <input
                className="w-full bg-[#f0f3ff] px-4 py-2 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                placeholder="Aryan Sharma"
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                Contact Phone Number *
              </label>

              <input
                className="w-full bg-[#f0f3ff] px-4 py-2 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                placeholder="098765 43210"
                required
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {/* Class + Program */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {/* Class */}
              <div className="space-y-1">
                <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                  Class Standard *
                </label>

                <select
                  className="w-full bg-[#f0f3ff] px-3 py-2 rounded text-xs text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                  required
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="" disabled>
                    Select Class
                  </option>

                  <option value="Class 10th">
                    Class 10th
                  </option>

                  <option value="Class 11th">
                    Class 11th
                  </option>

                  <option value="Class 12th">
                    Class 12th
                  </option>

                  <option value="Dropper / Target Repeater">
                    Dropper / Target
                  </option>
                </select>
              </div>

              {/* Program */}
              <div className="space-y-1">
                <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                  Program Wing *
                </label>

                <select
                  className="w-full bg-[#f0f3ff] px-3 py-2 rounded text-xs text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                  required
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="" disabled>
                    Select Course
                  </option>

                  <option value="IIT-JEE (Main & Adv.)">
                    IIT-JEE (Main &amp; Adv.)
                  </option>

                  <option value="NEET-UG">
                    NEET-UG Medical
                  </option>

                  <option value="Commerce Wing">
                    Commerce Wing
                  </option>

                  <option value="CUET-UG">
                    CUET-UG
                  </option>

                  <option value="CLAT">
                    CLAT Entrance
                  </option>

                  <option value="NCHMCT JEE / IHM">
                    NCHMCT JEE / IHM
                  </option>

                  <option value="NDA (Written)">
                    NDA Defence
                  </option>

                  <option value="CDS Examination">
                    CDS Examination
                  </option>

                  <option value="IPMAT / JIPMAT">
                    IPMAT (IIMs)
                  </option>

                  <option value="Classes 10th • 11th • 12th (CBSE / State Boards)">
                    School Boards (10/11/12th)
                  </option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1">
              <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                Specific Query (Optional)
              </label>

              <textarea
                className="w-full bg-[#f0f3ff] px-4 py-2 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                placeholder="Share your goals or question about batch schedules..."
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#fece57] text-[#251a00] font-label-caps uppercase tracking-widest rounded font-bold shadow-md hover:bg-[#ffdf98] transition-all text-xs cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span>SUBMITTING...</span>
                    <span className="material-symbols-outlined text-[16px] animate-spin">
                      progress_activity
                    </span>
                  </>
                ) : (
                  <>
                    <span>SUBMIT ADMISSION ENQUIRY</span>

                    <span className="material-symbols-outlined text-[16px]">
                      send
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <p className="text-center text-[11px] text-[#75777d]">
              Or call our desk directly at{' '}
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="text-[#775a00] font-bold underline"
              >
                {CONTACT_INFO.phone}
              </a>
            </p>

          </form>
        )}
      </div>
    </div>
  );
};