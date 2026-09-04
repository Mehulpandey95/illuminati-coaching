import React from 'react';
import { REVIEWS_DATA } from '../data/iccData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="w-full py-16 lg:py-24 bg-[#f0f3ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            Parent &amp; Student Voice
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            What Students Say About ICC
          </h2>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#ffdf98]/30 rounded-full border border-[#ffdf98]/50">
            <div className="flex text-[#775a00] text-[16px]">
              <span className="material-symbols-outlined text-[16px]">star</span>
              <span className="material-symbols-outlined text-[16px]">star</span>
              <span className="material-symbols-outlined text-[16px]">star</span>
              <span className="material-symbols-outlined text-[16px]">star</span>
              <span className="material-symbols-outlined text-[16px]">star_half</span>
            </div>
            <span className="font-label-caps text-xs text-[#0d1c32] font-semibold">
              4.7 / 5 Google Rating • Based on 141+ Reviews
            </span>
          </div>
        </div>

        {/* 3 Real Verified Google Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              className="bg-[#ffffff] p-8 rounded-lg shadow-sm flex flex-col justify-between space-y-6 border border-[#e2e8f0] hover:border-[#775a00]/30 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex text-[#775a00]">
                  {[...Array(review.rating)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[18px]"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-[#0d1c32] italic leading-relaxed text-[15px]">
                  {review.comment}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#f0f3ff]">
                <div
                  className={`w-10 h-10 rounded-full font-headline-sm flex items-center justify-center font-bold text-sm ${review.initialBg}`}
                >
                  {review.initial}
                </div>
                <div>
                  <h5 className="font-subheading-md text-[#0d1c32] font-bold text-sm">
                    {review.author}
                  </h5>
                  <span className="font-label-caps text-[10px] text-[#45474d] uppercase font-semibold">
                    Verified Google Reviewer
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <a
            className="inline-flex items-center gap-1.5 font-label-caps uppercase tracking-wider text-[#775a00] hover:text-[#0d1c32] transition-colors font-bold text-xs"
            href="https://www.google.com/search?q=illuminati+coaching+classes+bhopal"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span>View All Google Reviews</span>
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          </a>
        </div>
      </div>
    </section>
  );
};
