import { motion } from 'framer-motion';

export default function Collections() {
  const collections = [
    {
      id: 1,
      name: 'Luxury Sofas',
      description: 'Sophisticated seating crafted for ultimate comfort and statement styling.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
    {
      id: 2,
      name: 'Modern Beds',
      description: 'Serene sleeping sanctuaries designed for elegant, restorative rest.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
    {
      id: 3,
      name: 'Dining Sets',
      description: 'Exquisite gathering spaces crafted for beautiful culinary experiences.',
      image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
    {
      id: 4,
      name: 'Office Furniture',
      description: 'Inspiring workspaces designed to combine maximum focus and productivity.',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
    {
      id: 5,
      name: 'Accent Chairs',
      description: 'Sculptural statements that add personality and color to empty spaces.',
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
    {
      id: 6,
      name: 'Storage Solutions',
      description: 'Elegant credenzas and wardrobes that keep clutter neatly hidden.',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
      href: '#best-sellers',
    },
  ];

  return (
    <section id="collections" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            Our Curated Lines
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            Shop by Collection
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Each collection is thoughtfully designed to bring harmony, luxury, and functionality to every room in your home.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-[450px] overflow-hidden bg-charcoal shadow-md border border-gold/10"
            >
              {/* Card Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-80"
                style={{ backgroundImage: `url('${col.image}')` }}
              />
              
              {/* Dark Overlay that lightens on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

              {/* Card Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-cream">
                <div className="translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  {/* Category Name */}
                  <h3 className="font-serif text-2xl font-medium tracking-wide mb-2">
                    {col.name}
                  </h3>
                  
                  {/* Short Description */}
                  <p className="text-xs text-cream/75 font-light tracking-wide leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-xs">
                    {col.description}
                  </p>

                  {/* View Button */}
                  <a
                    href={col.href}
                    className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-gold hover:text-cream transition-colors duration-300 border-b border-gold/50 pb-1 hover:border-cream"
                  >
                    View Collection
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
