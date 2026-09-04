import React, { useState, useEffect } from 'react';
import { ICC_ASSETS } from '../data/iccData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenEnquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenEnquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about-icc', label: 'About ICC' },
    { id: 'courses', label: 'Courses' },
    { id: 'why-icc', label: 'Why ICC' },
    { id: 'results', label: 'Results' },
    { id: 'faculty', label: 'Faculty' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#f9f9ff]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)]'
          : 'bg-[#f9f9ff]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo & Institute Brand */}
        <div className="flex items-center gap-4 shrink-0">
          <img
            alt="ICC Illuminati Coaching Classes Logo"
            className="h-9 w-auto object-contain cursor-pointer"
            src={ICC_ASSETS.headerLogo}
            onClick={(e) => handleLinkClick(e, 'home')}
          />
          <a
            className="flex flex-col text-left group"
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
          >
            <span className="font-headline-sm text-[17px] sm:text-[19px] tracking-tight text-[#0d1c32] uppercase group-hover:text-[#775a00] transition-colors">
              ILLUMINATI COACHING CLASSES (ICC)
            </span>
            <span className="font-label-caps text-[10px] sm:text-[11px] uppercase text-[#775a00] tracking-widest hidden sm:inline-block font-semibold">
              Bhopal • Premier Academic Institute
            </span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                id={`nav-${link.id}`}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`font-label-md transition-colors ${
                  isActive
                    ? 'text-[#775a00] font-semibold'
                    : 'text-[#45474d] hover:text-[#0d1c32]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Elements */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            id="header-enquire-btn"
            onClick={onOpenEnquiry}
            className="inline-flex items-center justify-center px-5 py-2 bg-[#fece57] text-[#251a00] font-label-caps uppercase tracking-wider rounded transition-all hover:bg-[#ffdf98] active:scale-95 shadow-[0_2px_6px_rgba(119,90,0,0.15)] font-bold cursor-pointer text-xs"
          >
            ENQUIRE NOW
          </button>

          {/* User Icon indicator matching Stitch AI */}
          <div
            className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center text-[#ffffff] shadow-sm cursor-pointer"
            title="ICC Academic Portal"
            onClick={() => onNavigate('contact')}
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#0d1c32] hover:bg-[#e8eeff] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#f9f9ff] border-b border-[#dfe8ff] px-6 py-5 shadow-xl animate-fadeIn">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`py-2 px-3 rounded text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#e8eeff] text-[#775a00] font-bold'
                      : 'text-[#45474d] hover:bg-[#f0f3ff]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#dfe8ff] flex flex-col gap-2">
              <a
                href="tel:07697086282"
                className="flex items-center gap-2 text-sm text-[#0d1c32] font-semibold py-1"
              >
                <span className="material-symbols-outlined text-[#775a00]">call</span>
                Call: 8982086282 / 07697086282
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-2.5 bg-[#fece57] text-[#251a00] font-label-caps uppercase rounded text-center font-bold tracking-wider"
              >
                Enquire Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
