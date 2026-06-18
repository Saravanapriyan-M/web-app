import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'The Svelto Lounge',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 2,
    title: 'Aurelia Dining Nook',
    category: 'Dining Space',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 3,
    title: 'Verona Sanctuary Bed',
    category: 'Master Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[1/1]',
  },
  {
    id: 4,
    title: 'Bauhaus Creative Study',
    category: 'Office & Library',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 5,
    title: 'Minimalist Walnut Sitting',
    category: 'Lounge Area',
    image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 6,
    title: 'Sunlit Dining Alcove',
    category: 'Kitchen & Dining',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    aspect: 'aspect-[1/1]',
  },
];

export default function Gallery() {
  const [activeIdx, setActiveIdx] = useState(null);

  const openLightbox = (idx) => {
    setActiveIdx(idx);
  };

  const closeLightbox = () => {
    setActiveIdx(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeIdx === null) return;
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx]);

  return (
    <section className="py-24 bg-beige/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            Spaces We Love
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            Interior Inspiration Gallery
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Browse styled spaces showcasing Aurelia collections in real, beautifully designed residential environments.
          </p>
        </div>

        {/* Masonry-Style Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid mb-6 relative group overflow-hidden bg-charcoal shadow-sm border border-gold/5 cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full ${item.aspect} object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90`}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-cream">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] tracking-wider uppercase text-gold font-medium mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg font-medium">{item.title}</h3>
                  </div>
                  <div className="p-2 border border-cream/20 rounded-full hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300">
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-charcoal/95 backdrop-blur-md"
            />

            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-cream/70 hover:text-cream p-2 border border-cream/15 rounded-full hover:bg-cream/10 transition-colors z-50"
            >
              <X size={22} />
            </button>

            {/* Slider Controls */}
            <button
              onClick={prevImage}
              className="absolute left-6 text-cream/70 hover:text-cream p-3 border border-cream/15 rounded-full hover:bg-cream/10 transition-colors z-50 hidden sm:block"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 text-cream/70 hover:text-cream p-3 border border-cream/15 rounded-full hover:bg-cream/10 transition-colors z-50 hidden sm:block"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[80vh] z-10 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[activeIdx].image}
                alt={galleryItems[activeIdx].title}
                className="max-w-full max-h-[70vh] object-contain shadow-2xl border border-gold/10"
              />
              
              {/* Meta Caption */}
              <div className="mt-4 text-center text-cream">
                <span className="text-[10px] tracking-widest uppercase text-gold font-medium block mb-1">
                  {galleryItems[activeIdx].category}
                </span>
                <h4 className="font-serif text-lg font-medium">
                  {galleryItems[activeIdx].title}
                </h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
