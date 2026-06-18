import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1], // easeOutQuart
      },
    },
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed opacity-70 scale-105 transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80')`,
        }}
      />

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full text-left mt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl bg-cream/5 backdrop-blur-md border border-gold/10 p-8 md:p-12 rounded-lg shadow-2xl"
        >
          {/* Accent Gold Line */}
          <motion.div
            variants={itemVariants}
            className="w-12 h-[2px] bg-gold mb-6"
          />

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-cream leading-tight font-medium"
          >
            Crafted for Comfort.<br />
            <span className="text-gold italic font-normal">Designed for Life.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base md:text-lg text-cream/80 font-light tracking-wide leading-relaxed font-sans"
          >
            Discover timeless furniture that transforms every space into a masterpiece. Experience the harmony of master craftsmanship, premium sustainable wood, and refined comfort.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#best-sellers"
              className="inline-flex justify-center items-center px-8 py-4 bg-gold text-charcoal hover:bg-gold-dark font-medium tracking-widest uppercase text-xs transition-all duration-300 shadow-lg hover:shadow-gold/20"
            >
              Shop Collection
            </a>
            <a
              href="#collections"
              className="inline-flex justify-center items-center px-8 py-4 border border-cream/30 text-cream hover:bg-cream hover:text-charcoal font-medium tracking-widest uppercase text-xs transition-all duration-300 backdrop-blur-sm"
            >
              Explore Catalog
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center">
        <span className="text-[10px] tracking-[0.25em] uppercase text-cream/60 mb-2 font-medium">Scroll to discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cream/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
