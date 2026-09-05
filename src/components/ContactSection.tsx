import React, { useState, useEffect } from 'react';
import { CONTACT_INFO } from '../data/iccData';

interface ContactSectionProps {
  prefilledCourse?: string;
  onClearPrefill?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledCourse,
  onClearPrefill,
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

  // ===============================
  // SUBMIT ENQUIRY
  // ===============================
  const handleSubmit = async (e: React.FormEvent) => {
    console.log("FORM SUBMIT CLICKED");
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

      // Successfully submitted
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

  // ===============================
  // RESET FORM
  // ===============================
  const handleReset = () => {
    setFullName('');
    setPhoneNumber('');
    setStudentClass('');
    setProgram('');
    setMessage('');
    setSubmitted(false);

    if (onClearPrefill) {
      onClearPrefill();
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-16 lg:py-24 bg-[#f9f9ff]"
    >
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">

        {/* ===============================
            SECTION HEADER
        =============================== */}
        <div className="text-center max-w-2xl mx-auto space-y-2">

          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            Connect With Us
          </span>

          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            Visit Illuminati Coaching Classes
          </h2>

          <p className="font-body-md text-[#45474d]">
            Reach our administrative desk, schedule a personal
            consultation, or visit our central campus in Bhopal.
          </p>

        </div>

        {/* ===============================
            MAIN GRID
        =============================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* ===============================
              LEFT INSTITUTE INFO
          =============================== */}
          <div className="lg:col-span-5 bg-[#f0f3ff] p-8 rounded-xl shadow-sm space-y-8 flex flex-col justify-between border border-[#dfe8ff]">

            <div className="space-y-6">

              <div className="space-y-1">

                <span className="font-label-caps text-xs uppercase text-[#775a00] font-bold block">
                  CAMPUS HEADQUARTERS
                </span>

                <h3 className="font-headline-sm text-xl text-[#0d1c32] font-bold">
                  ILLUMINATI COACHING CLASSES (ICC)
                </h3>

              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-3 text-[#45474d]">

                <div className="w-8 h-8 rounded-full bg-[#dfe8ff] flex items-center justify-center shrink-0 mt-0.5">

                  <span className="material-symbols-outlined text-[#0d1c32] text-[18px]">
                    location_on
                  </span>

                </div>

                <p className="font-body-md text-sm leading-relaxed">
                  {CONTACT_INFO.address}
                </p>

              </div>

              {/* PHONE */}
              <div className="flex items-center gap-3 text-[#0d1c32]">

                <div className="w-8 h-8 rounded-full bg-[#ffdf98]/40 flex items-center justify-center shrink-0">

                  <span className="material-symbols-outlined text-[#775a00] text-[18px]">
                    call
                  </span>

                </div>

                <div>

                  <span className="font-label-caps text-[10px] text-[#45474d] uppercase block font-semibold">
                    Admissions Desk
                  </span>

                  <a
                    className="font-subheading-md text-base font-bold text-[#0d1c32] hover:text-[#775a00] transition-colors"
                    href={`tel:${CONTACT_INFO.phone}`}
                  >
                    {CONTACT_INFO.phone}
                  </a>

                </div>

              </div>

              {/* SOCIAL */}
              <div className="space-y-2 pt-2">

                <span className="font-label-caps text-xs uppercase text-[#45474d] font-bold block">
                  Official Channels
                </span>

                <div className="flex flex-col gap-2 font-body-sm text-sm text-[#45474d]">

                  <div className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-[#775a00] text-[18px]">
                      alternate_email
                    </span>

                    <span>
                      Instagram:{' '}
                      <strong className="text-[#0d1c32]">
                        {CONTACT_INFO.instagram}
                      </strong>
                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <span className="material-symbols-outlined text-[#775a00] text-[18px]">
                      share
                    </span>

                    <span>
                      Facebook:{' '}
                      <strong className="text-[#0d1c32]">
                        {CONTACT_INFO.facebook}
                      </strong>
                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* QUICK ACTIONS */}
            <div className="pt-4 flex flex-wrap gap-3">

              <a
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101c2f] text-[#ffffff] rounded font-label-caps uppercase tracking-wider hover:bg-[#000000] transition-colors font-bold text-xs"
                href={`tel:${CONTACT_INFO.phone}`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  call
                </span>

                <span>Call Now</span>
              </a>

              <a
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#d6e3ff] text-[#0d1c32] rounded font-label-caps uppercase tracking-wider hover:bg-[#dfe8ff] transition-colors font-bold text-xs"
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  'Illuminati Coaching Classes Bhopal'
                )}`}
                rel="noopener noreferrer"
                target="_blank"
              >

                <span className="material-symbols-outlined text-[16px]">
                  directions
                </span>

                <span>Get Directions</span>

              </a>

            </div>

          </div>

          {/* ===============================
              RIGHT ENQUIRY FORM
          =============================== */}
          <div className="lg:col-span-7 bg-[#ffffff] p-8 rounded-xl shadow-sm space-y-6 border border-[#e2e8f0]">

            <div className="space-y-1">

              <h3 className="font-headline-sm text-xl text-[#0d1c32] font-bold">
                Request Academic Counselling
              </h3>

              <p className="font-body-sm text-sm text-[#45474d]">
                Submit your enquiry below. Our academic coordinators
                will contact you within 24 hours.
              </p>

            </div>

            {/* ===============================
                SUCCESS MESSAGE
            =============================== */}
            {submitted ? (

              <div
                id="form-feedback"
                className="p-6 bg-[#f0f3ff] rounded-lg text-center space-y-3 border border-[#d6e3ff] animate-fadeIn"
              >

                <div className="w-12 h-12 rounded-full bg-[#fece57] text-[#251a00] flex items-center justify-center mx-auto">

                  <span className="material-symbols-outlined text-[28px]">
                    check
                  </span>

                </div>

                <h4 className="font-headline-sm text-lg text-[#0d1c32] font-bold">
                  Enquiry Successfully Received!
                </h4>

                <p className="text-sm text-[#45474d] max-w-md mx-auto">

                  Thank you,{' '}
                  <strong className="text-[#0d1c32]">
                    {fullName}
                  </strong>
                  . Your enquiry for{' '}

                  <strong className="text-[#775a00]">
                    {program}
                  </strong>{' '}

                  has been logged with the ICC Bhopal academic desk.
                  Our counselling team will call you at{' '}

                  <strong className="text-[#0d1c32]">
                    {phoneNumber}
                  </strong>{' '}

                  shortly.

                </p>

                <div className="pt-2">

                  <button
                    onClick={handleReset}
                    className="px-5 py-2 text-xs font-label-caps uppercase bg-[#101c2f] text-[#ffffff] rounded font-bold hover:bg-[#000000] cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>

                </div>

              </div>

            ) : (

              /* ===============================
                 FORM
              =============================== */
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                id="enquiry-form"
              >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  {/* STUDENT NAME */}
                  <div className="space-y-1">

                    <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                      Student Full Name *
                    </label>

                    <input
                      className="w-full bg-[#f0f3ff] px-4 py-2.5 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                      placeholder="e.g. Aryan Sharma"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(e.target.value)
                      }
                    />

                  </div>

                  {/* PHONE */}
                  <div className="space-y-1">

                    <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                      Contact Phone Number *
                    </label>

                    <input
                      className="w-full bg-[#f0f3ff] px-4 py-2.5 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                      placeholder="e.g. 098765 43210"
                      required
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) =>
                        setPhoneNumber(e.target.value)
                      }
                    />

                  </div>

                  {/* STUDENT CLASS */}
                  <div className="space-y-1">

                    <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                      Current / Target Class *
                    </label>

                    <select
                      className="w-full bg-[#f0f3ff] px-4 py-2.5 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                      required
                      value={studentClass}
                      onChange={(e) =>
                        setStudentClass(e.target.value)
                      }
                    >

                      <option value="" disabled>
                        Select Current Standard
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
                        Dropper / Target Repeater
                      </option>

                    </select>

                  </div>

                  {/* PROGRAM */}
                  <div className="space-y-1">

                    <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                      Program / Entrance Wing *
                    </label>

                    <select
                      className="w-full bg-[#f0f3ff] px-4 py-2.5 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                      required
                      value={program}
                      onChange={(e) =>
                        setProgram(e.target.value)
                      }
                    >

                      <option value="" disabled>
                        Select Targeted Program
                      </option>

                      <option value="IIT-JEE (Main & Adv.)">
                        IIT-JEE (Main & Advanced)
                      </option>

                      <option value="NEET-UG">
                        NEET-UG Medical
                      </option>

                      <option value="Commerce Wing">
                        Senior Secondary Commerce
                      </option>

                      <option value="CUET-UG">
                        CUET-UG
                      </option>

                      <option value="CLAT">
                        CLAT / Law Entrance
                      </option>

                      <option value="NCHMCT JEE / IHM">
                        NCHMCT JEE / IHM
                      </option>

                      <option value="NDA (Written)">
                        NDA (National Defence Academy)
                      </option>

                      <option value="CDS Examination">
                        CDS Examination
                      </option>

                      <option value="IPMAT / JIPMAT">
                        IPMAT / JIPMAT (IIMs)
                      </option>

                      <option value="Classes 10th • 11th • 12th (CBSE / State Boards)">
                        School Boards 10th / 11th / 12th
                      </option>

                    </select>

                  </div>

                </div>

                {/* MESSAGE */}
                <div className="space-y-1">

                  <label className="font-label-caps text-xs text-[#0d1c32] uppercase tracking-wider block font-bold">
                    Message or Specific Query (Optional)
                  </label>

                  <textarea
                    className="w-full bg-[#f0f3ff] px-4 py-2.5 rounded text-sm text-[#0d1c32] outline-none border border-[#dfe8ff] focus:border-[#775a00] focus:bg-[#ffffff] transition-all"
                    placeholder="Tell us your academic objectives, current school/board, or questions regarding batch timings..."
                    rows={3}
                    value={message}
                    onChange={(e) =>
                      setMessage(e.target.value)
                    }
                  />

                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 bg-[#fece57] text-[#251a00] font-label-caps uppercase tracking-widest rounded shadow-md hover:bg-[#ffdf98] active:scale-95 transition-all flex items-center justify-center gap-2 font-bold text-xs ${
                    isSubmitting
                      ? 'opacity-60 cursor-not-allowed'
                      : 'cursor-pointer'
                  }`}
                >

                  <span>
                    {isSubmitting
                      ? 'SUBMITTING...'
                      : 'SUBMIT ENQUIRY'}
                  </span>

                  <span className="material-symbols-outlined text-[16px]">
                    {isSubmitting ? 'hourglass_top' : 'send'}
                  </span>

                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};