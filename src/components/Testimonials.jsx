import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Interior Designer',
    location: 'Los Angeles, CA',
    product: 'Svelto Bouclé Sofa',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    quote: "The Svelto Bouclé Sofa is the absolute highlight of my living room redesign. The fabric texture is rich and high-end, and the curves add organic warmth. It's rare to find furniture that functions as both a comfortable seat and a high-art centerpiece.",
    rating: 5,
  },
  {
    id: 2,
    name: 'David Kim',
    role: 'Architect',
    location: 'Chicago, IL',
    product: 'Aurelia Walnut Dining Table',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    quote: "I am deeply impressed by the craftsmanship of the Aurelia Walnut table. As an architect, I pay close attention to structural details and joinery. The alignment of the grain and the clean support lines show a master's level of execution.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Brand consultant',
    location: 'New York, NY',
    product: 'Verona Tufted Bed Frame',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    quote: "From ordering to white-glove setup in my apartment, the experience was flawless. The Verona Bed Frame is exceptionally solid, doesn't squeak at all, and the tufted headboard feels like a luxury hotel retreat. Aurelia has won a customer for life.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            Real Experiences
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            What Our Patrons Say
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Read stories from interior designers, design professionals, and collectors who trust Aurelia in their daily lives.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative flex flex-col justify-between p-8 bg-beige/30 hover:bg-beige/65 border border-gold/5 rounded-lg shadow-sm transition-all duration-300"
            >
              {/* Quote Icon Background */}
              <div className="absolute top-6 right-6 text-gold/10 pointer-events-none">
                <Quote size={56} strokeWidth={1} />
              </div>

              <div>
                {/* Rating */}
                <div className="flex text-gold mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="mr-1" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-charcoal/85 text-sm font-light italic leading-relaxed mb-6 font-sans">
                  "{test.quote}"
                </p>
              </div>

              {/* Client Info Panel */}
              <div className="flex items-center pt-6 border-t border-gold/10 mt-4">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border border-gold/30"
                />
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-charcoal leading-tight">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-charcoal/60 font-medium tracking-wide mt-0.5">
                    {test.role} &middot; {test.location}
                  </p>
                  <span className="inline-block mt-1 text-[9px] bg-gold/10 text-walnut px-2 py-0.5 rounded font-medium">
                    Purchased: {test.product}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
