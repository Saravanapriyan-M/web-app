import { motion } from 'framer-motion';
import { Gem, ShieldCheck, Leaf, Truck, RotateCcw, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const values = [
    {
      id: 1,
      icon: Gem,
      title: 'Premium Materials',
      description: 'Carefully curated solid North American walnut, French oak, and premium upholstery fabrics designed to last generations.',
    },
    {
      id: 2,
      icon: Award,
      title: 'Handcrafted Quality',
      description: 'Meticulously crafted by master artisans who blend traditional joinery techniques with modern precision styling.',
    },
    {
      id: 3,
      icon: Leaf,
      title: 'Sustainable Wood',
      description: 'Sourced from certified, responsibly managed forests. We plant ten native trees for every furniture piece crafted.',
    },
    {
      id: 4,
      icon: Truck,
      title: 'White-Glove Delivery',
      description: 'Enjoy free premium delivery, full in-home assembly, and professional packaging removal in your room of choice.',
    },
    {
      id: 5,
      icon: RotateCcw,
      title: 'Easy Returns',
      description: 'If you are not completely in love with your new piece, we offer a stress-free 30-day return policy with free pickup.',
    },
    {
      id: 6,
      icon: ShieldCheck,
      title: '5-Year Warranty',
      description: 'We believe in our craftsmanship. Every single piece is backed by an industry-leading 5-year structural warranty.',
    },
  ];

  return (
    <section className="py-24 bg-cream border-t border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            The Aurelia Standard
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            Why Choose Us
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            We are dedicated to creating an unmatched shopping experience, from the selection of raw sustainable materials to in-home setup.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-8 bg-beige/30 hover:bg-beige/60 border border-gold/5 hover:border-gold/30 rounded-lg shadow-sm transition-all duration-300 text-left hover:-translate-y-1"
              >
                {/* Icon Container */}
                <div className="w-12 h-12 bg-cream group-hover:bg-gold text-gold group-hover:text-charcoal rounded-full flex items-center justify-center mb-6 shadow-sm border border-gold/10 transition-colors duration-500">
                  <Icon size={22} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-charcoal tracking-wide mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-charcoal/70 font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
