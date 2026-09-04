import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { WhyIccSection } from './components/WhyIccSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ResultsSection } from './components/ResultsSection';
import { FacultySection } from './components/FacultySection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { AdmissionBanner } from './components/AdmissionBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { PolicyModal } from './components/PolicyModal';
import { CONTACT_INFO } from './data/iccData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState<boolean>(false);
  const [prefilledCourse, setPrefilledCourse] = useState<string>('');
  const [policyTitle, setPolicyTitle] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Scroll listener for active section indicator & scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sectionIds = [
        'home',
        'about-icc',
        'courses',
        'why-icc',
        'results',
        'faculty',
        'gallery',
        'reviews',
        'contact',
      ];

      const scrollPosition = window.scrollY + 120;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80; // height of fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOpenEnquiryWithCourse = (courseName: string) => {
    setPrefilledCourse(courseName);
    setIsEnquiryModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f9f9ff] text-[#0d1c32] min-h-screen flex flex-col font-sans">
      {/* Fixed Sticky Header */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => setIsEnquiryModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full pt-20">
        {/* 1. Hero Section */}
        <HeroSection
          onExploreCourses={() => handleNavigate('courses')}
          onOpenEnquiry={() => setIsEnquiryModalOpen(true)}
        />

        {/* 2. 4-Metric Trust Bar */}
        <TrustBar />

        {/* 3. About ICC Section */}
        <AboutSection onDiscoverCourses={() => handleNavigate('courses')} />

        {/* 4. Courses Portfolio */}
        <CoursesSection onEnquireCourse={handleOpenEnquiryWithCourse} />

        {/* 5. Why Choose ICC */}
        <WhyIccSection />

        {/* 6. Roadmap: Concepts To Confidence */}
        <RoadmapSection />

        {/* 7. Results & Achievements */}
        <ResultsSection />

        {/* 8. Faculty Directorate */}
        <FacultySection />

        {/* 9. Campus Gallery */}
        <GallerySection />

        {/* 10. Reviews & Testimonials */}
        <ReviewsSection />

        {/* 11. Admission Callout Banner */}
        <AdmissionBanner onOpenEnquiry={() => setIsEnquiryModalOpen(true)} />

        {/* 12. Contact & Visit + Admission Form */}
        <ContactSection
          prefilledCourse={prefilledCourse}
          onClearPrefill={() => setPrefilledCourse('')}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPolicy={(title) => setPolicyTitle(title)}
      />

      {/* Quick Floating Actions (Call & Scroll to Top) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-11 h-11 rounded-full bg-[#101c2f] text-[#ffffff] shadow-lg flex items-center justify-center hover:bg-[#000000] active:scale-95 transition-all cursor-pointer border border-[#ffffff]/20"
          >
            <span className="material-symbols-outlined text-[22px]">arrow_upward</span>
          </button>
        )}

        <a
          href={`tel:${CONTACT_INFO.phone}`}
          aria-label="Call Admissions Desk"
          className="w-12 h-12 rounded-full bg-[#fece57] text-[#251a00] shadow-xl flex items-center justify-center hover:bg-[#ffdf98] active:scale-95 transition-all cursor-pointer border border-[#775a00]/30 animate-pulse hover:animate-none"
          title={`Call ICC: ${CONTACT_INFO.phone}`}
        >
          <span className="material-symbols-outlined text-[24px]">call</span>
        </a>
      </div>

      {/* Global Admission Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        prefilledCourse={prefilledCourse}
      />

      {/* Policy Modal */}
      <PolicyModal
        title={policyTitle}
        onClose={() => setPolicyTitle(null)}
      />
    </div>
  );
}
