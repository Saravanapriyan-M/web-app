import { motion } from 'framer-motion';

export default function AboutUs() {
  const values = [
    {
      title: 'Artisan Craftsmanship',
      text: 'Every joint, screw, and stitch is executed by hand. We believe in traditional craftsmanship that ensures heirloom-quality strength.',
    },
    {
      title: 'Sustainable Sourcing',
      text: 'We respect nature by using only FSC-certified North American walnut, European ash, and organic, non-toxic oils.',
    },
    {
      title: 'Functional Modernism',
      text: 'We design for today. Our furniture balances luxurious classic elegance with the clean utility demanded by modern lifestyles.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-beige/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Elegant Image Collage/Placement */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] bg-charcoal shadow-2xl relative overflow-hidden border border-gold/10">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] hover:scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
            </div>

            {/* Small floating detail card */}
            <div className="absolute -bottom-6 -right-6 bg-cream border border-gold/15 p-6 shadow-xl max-w-xs hidden sm:block">
              <span className="text-[10px] tracking-widest text-gold uppercase block mb-1 font-semibold">
                Est. 2012
              </span>
              <p className="font-serif text-sm text-charcoal italic leading-relaxed">
                "Preserving the art of handcrafting in a fast-paced world."
              </p>
            </div>
          </motion.div>

          {/* Right Side: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left"
          >
            <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
              Our Legacy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-6">
              About Aurelia Furniture
            </h2>
            <div className="w-16 h-[1px] bg-gold mb-6" />

            <p className="text-base text-charcoal/80 font-light leading-relaxed mb-6">
              Aurelia Furniture combines craftsmanship, innovation, and timeless design to create furniture that elevates everyday living. Every piece is carefully selected to provide beauty, durability, and comfort.
            </p>

            <p className="text-sm text-charcoal/70 font-light leading-relaxed mb-8">
              Founded on the belief that furniture is the architecture of home life, we set out to build collections that resist passing trends. By sourcing premium sustainable hardwoods and collaborating with multi-generational woodcarvers, we make sure that each console, bed, and dining table carries its own unique story.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gold/10 pt-8">
              {values.map((v, idx) => (
                <div key={idx} className="flex flex-col">
                  <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                    {v.title}
                  </h4>
                  <p className="text-[11px] text-charcoal/65 leading-relaxed font-light">
                    {v.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
