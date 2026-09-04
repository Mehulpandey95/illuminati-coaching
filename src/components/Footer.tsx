import React from 'react';
import { ICC_ASSETS, CONTACT_INFO } from '../data/iccData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenPolicy: (title: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPolicy }) => {
  return (
    <footer className="w-full bg-[#101c2f] text-[#ffffff] text-sm pt-16 pb-8 shadow-[0_-1px_10px_rgba(0,0,0,0.06)] border-t border-[#775a00]/30">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                alt="ICC Illuminati Coaching Classes Logo"
                className="h-9 w-auto object-contain brightness-0 invert"
                src={ICC_ASSETS.footerLogo}
              />
              <span className="font-headline-sm text-lg text-[#ffffff] tracking-tight font-bold">
                ICC BHOPAL
              </span>
            </div>
            <p className="font-subheading-md text-sm italic text-[#ffdf98]">
              Where Preparation Meets Excellence.
            </p>
            <p className="text-[#79849c] text-xs leading-relaxed">
              Pioneering rigorous academic coaching, structured competitive mentorship, and
              distinguished conceptual mastery for premier school and entrance examinations in Central India.
            </p>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-label-caps text-xs uppercase text-[#ffdf98] tracking-widest font-bold">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about-icc')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  About ICC Legacy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('why-icc')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Why Choose ICC
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('results')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Academic Results &amp; AIRs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faculty')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Distinguished Faculty
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Campus Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('reviews')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Parent &amp; Student Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Course Programs */}
          <div className="space-y-3">
            <h4 className="font-label-caps text-xs uppercase text-[#ffdf98] tracking-widest font-bold">
              Course Programs
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  IIT-JEE (Main &amp; Advanced)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  NEET-UG Medical Wing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Pre-Foundation (Class 8th to 10th)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Senior Secondary CBSE / State Boards
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Olympiads, NTSE &amp; KVPY
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-[#79849c] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  Intensive Crash Courses &amp; Test Series
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Desk */}
          <div className="space-y-3">
            <h4 className="font-label-caps text-xs uppercase text-[#ffdf98] tracking-widest font-bold">
              Official Desk
            </h4>
            <div className="space-y-2 text-xs text-[#79849c]">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ffdf98] text-[18px]">
                  call
                </span>
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-[#ffffff] font-semibold hover:text-[#ffdf98]">
                  {CONTACT_INFO.phone} / {CONTACT_INFO.phoneAlt}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[#ffdf98] text-[18px] shrink-0">
                  location_on
                </span>
                <span>Illuminati Coaching Classes, Bhopal, Madhya Pradesh, India</span>
              </p>
              <div className="pt-2 space-y-1.5 border-t border-[#ffffff]/10">
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffdf98] text-[18px]">
                    alternate_email
                  </span>
                  <span className="text-[#ffffff] font-medium">{CONTACT_INFO.instagram}</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffdf98] text-[18px]">
                    share
                  </span>
                  <span>{CONTACT_INFO.facebook}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-6 border-t border-[#ffffff]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#79849c]">
          <p>© 2026 Illuminati Coaching Classes (ICC), Bhopal. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenPolicy('Terms of Admission')}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              Terms of Admission
            </button>
            <button
              onClick={() => onOpenPolicy('Privacy Statement')}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              Privacy Statement
            </button>
            <button
              onClick={() => onOpenPolicy('Student Code of Conduct')}
              className="hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              Student Code of Conduct
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
