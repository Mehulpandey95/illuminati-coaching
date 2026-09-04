import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/iccData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = [
    'All',
    'Classrooms',
    'Faculty',
    'Students',
    'Events',
    'Test Sessions',
    'Institute',
  ];

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="w-full py-16 lg:py-24 bg-[#f9f9ff]">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-caps text-xs uppercase text-[#775a00] tracking-widest font-bold">
            Campus Life
          </span>
          <h2 className="font-headline-xl text-3xl lg:text-4xl text-[#0d1c32]">
            Life &amp; Learning At ICC
          </h2>
          <p className="font-body-md text-[#45474d]">
            Explore our smart digital classrooms, collaborative review sessions, and dedicated academic halls.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded font-label-caps uppercase tracking-wider text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#101c2f] text-[#ffffff] shadow-sm font-bold'
                    : 'bg-[#f0f3ff] text-[#45474d] hover:text-[#0d1c32] hover:bg-[#e8eeff]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="relative group overflow-hidden rounded-lg shadow-sm bg-[#f0f3ff] h-72 cursor-pointer border border-[#e2e8f0]"
            >
              <img
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={item.imageUrl}
              />
              <div className="absolute inset-0 bg-[#101c2f]/65 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-[#ffffff]">
                <span className="font-label-caps text-xs uppercase text-[#ffdf98] font-bold">
                  {item.category} • {item.title}
                </span>
                <p className="font-subheading-md text-base mt-1 font-semibold text-[#ffffff]">
                  {item.subtitle}
                </p>
                <span className="text-xs text-[#d6e3ff] mt-2 inline-flex items-center gap-1 font-medium">
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  Click to Expand
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101c2f]/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#101c2f] text-[#ffffff] rounded-xl overflow-hidden shadow-2xl relative border border-[#775a00]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#000000]/60 text-[#ffffff] flex items-center justify-center hover:bg-[#fece57] hover:text-[#251a00] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <img
              src={lightboxImage.imageUrl}
              alt={lightboxImage.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 bg-[#101c2f] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#ffffff]/10">
              <div>
                <span className="font-label-caps text-xs uppercase text-[#ffdf98] font-bold">
                  {lightboxImage.category}
                </span>
                <h3 className="font-headline-sm text-xl text-[#ffffff] font-bold mt-0.5">
                  {lightboxImage.title}
                </h3>
                <p className="text-sm text-[#d6e3ff]/80">
                  {lightboxImage.subtitle}
                </p>
              </div>
              <span className="text-xs text-[#79849c] font-mono shrink-0">
                ICC Bhopal Campus Gallery
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
