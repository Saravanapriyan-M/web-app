import { useState } from 'react';
import { Star, ShoppingBag, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const products = [
  {
    id: 'p1',
    name: 'Svelto Bouclé Sofa',
    price: 2499,
    rating: 4.9,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=80',
    description: 'Draped in luxurious, high-textured bouclé fabric, the Svelto Sofa features organic curved silhouettes and premium multi-density foam seating. Its minimalist wooden base adds stability and elegant contrast.',
    materials: 'Premium Belgian Bouclé, Solid Kiln-dried Ash Wood, High-resiliency Foam',
    dimensions: '88"W x 36"D x 31"H',
  },
  {
    id: 'p2',
    name: 'Aurelia Walnut Dining Table',
    price: 1899,
    rating: 4.8,
    reviews: 28,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80',
    description: 'The centerpiece of modern dining. Carved from select sustainable North American walnut, this dining table showcases unique grain flow, beveled edge detailing, and elegant tapered legs.',
    materials: 'Solid North American Walnut, Natural Oils Satin Finish',
    dimensions: '78"W x 38"D x 30"H',
  },
  {
    id: 'p3',
    name: 'Verona Tufted Bed Frame',
    price: 1699,
    rating: 5.0,
    reviews: 19,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
    description: 'Rest in luxurious comfort. The Verona features a tall, deeply hand-tufted headboard padded with organic wool. Sturdy European pine slate system supports any premium mattress.',
    materials: 'Cream Linen Blend, Soft Wool Blend Padding, Solid European Pine Slats',
    dimensions: '86"W x 68"D x 52"H (Queen)',
  },
  {
    id: 'p4',
    name: 'Elowen Walnut Credenza',
    price: 1299,
    rating: 4.9,
    reviews: 31,
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80',
    description: 'A masterpiece of sleek storage. The Elowen features clean lines, four soft-close push-to-open doors, and adjustable shelving inside. A wire-management backplate keeps media tidy.',
    materials: 'Walnut Veneer Body, Solid Brass Feet, Soft-close Hardware',
    dimensions: '72"W x 18"D x 28"H',
  },
  {
    id: 'p5',
    name: 'Sienna Lounge Chair',
    price: 849,
    rating: 4.8,
    reviews: 55,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80',
    description: 'An accent of pure class. Sculpted from premium steam-bent oak, the Sienna lounge features a deep-set seat and a padded textured cushion, inviting long hours of relaxed reading.',
    materials: 'Solid White Oak Frame, Italian Leather/Linen Cushion',
    dimensions: '30"W x 32"D x 29"H',
  },
  {
    id: 'p6',
    name: 'Bauhaus Oak Desk',
    price: 999,
    rating: 4.7,
    reviews: 14,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
    description: 'Minimalism meets focus. This study and office desk features a single solid oak drawer box, integrated charging conduits, and minimalist black steel legs with leveling feet.',
    materials: 'Solid White Oak, Textured Matte Black Steel Legs',
    dimensions: '55"W x 26"D x 30"H',
  },
  {
    id: 'p7',
    name: 'Marrakesh Brass Accent Table',
    price: 499,
    rating: 4.9,
    reviews: 22,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
    description: 'Handcrafted in Morocco, this accent table features subtle hand-hammered details on premium brass. The soft metallic sheen reflects warm lighting beautifully in any cozy nook.',
    materials: '100% Solid Hammered Brass, Anti-tarnish Satin Coating',
    dimensions: '18"Diameter x 20"H',
  },
  {
    id: 'p8',
    name: 'Celeste Velvet Armchair',
    price: 749,
    rating: 4.8,
    reviews: 37,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=600&q=80',
    description: 'Rich velvet indulgence. The Celeste features deep vertical channels, a plush high-density seat, and slender brass-tipped legs that lend mid-century grandeur to modern interiors.',
    materials: 'Royal Velvet Upholstery, Carbon Steel Legs, Brass Tips',
    dimensions: '32"W x 30"D x 34"H',
  },
];

export default function BestSellers({ onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleQuickView = (prod) => {
    setSelectedProduct(prod);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="best-sellers" className="py-24 bg-beige/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            Customer Favorites
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            The Best Sellers
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Discover our most sought-after designs, recognized for their unmatched durability, comfort, and timeless beauty.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col justify-between">
              {/* Product Image Panel */}
              <div className="relative aspect-[3/4] overflow-hidden bg-charcoal mb-4 shadow-sm border border-gold/5">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Quick actions overlay */}
                <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <button
                    onClick={() => handleQuickView(product)}
                    className="p-3 bg-cream text-charcoal hover:bg-gold hover:text-cream transition-colors duration-300 rounded-full shadow-lg"
                    title="Quick View"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="p-3 bg-cream text-charcoal hover:bg-gold hover:text-cream transition-colors duration-300 rounded-full shadow-lg"
                    title="Add to Cart"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>

              {/* Product Details */}
              <div className="flex flex-col text-left">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-semibold text-charcoal tracking-wide pr-2">
                    {product.name}
                  </h3>
                  <span className="text-sm font-semibold text-walnut font-serif whitespace-nowrap">
                    {formatPrice(product.price)}
                  </span>
                </div>
                
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                        className="stroke-1.5"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-charcoal/50 font-medium font-sans">
                    ({product.reviews})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeQuickView}
              className="absolute inset-0 bg-charcoal/65 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative bg-cream w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl z-10 border border-gold/15 flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={closeQuickView}
                className="absolute top-4 right-4 text-charcoal/60 hover:text-charcoal p-1 border border-charcoal/10 rounded-full hover:bg-beige/30 transition-all duration-300 z-20"
              >
                <X size={20} />
              </button>

              {/* Left Side: Product Image */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-auto min-h-[350px] bg-charcoal relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Side: Details & Actions */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-left">
                <span className="text-[10px] tracking-[0.2em] font-semibold text-gold uppercase mb-2">
                  Aurelia Signature
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-medium text-charcoal mb-2">
                  {selectedProduct.name}
                </h3>
                
                {/* Price and Rating */}
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-xl font-semibold text-walnut font-serif">
                    {formatPrice(selectedProduct.price)}
                  </span>
                  <div className="h-4 w-[1px] bg-gold/30" />
                  <div className="flex items-center space-x-1">
                    <div className="flex text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < Math.floor(selectedProduct.rating) ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-charcoal/50 font-medium">
                      ({selectedProduct.reviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-charcoal/80 font-light leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Specs */}
                <div className="space-y-2 border-t border-gold/10 pt-4 mb-8 text-xs font-sans text-charcoal/70">
                  <div>
                    <span className="font-semibold text-charcoal">Materials:</span> {selectedProduct.materials}
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal">Dimensions:</span> {selectedProduct.dimensions}
                  </div>
                </div>

                {/* Actions */}
                <button
                  onClick={() => {
                    onAddToCart(selectedProduct);
                    closeQuickView();
                  }}
                  className="w-full py-4 bg-gold text-charcoal hover:bg-gold-dark font-medium tracking-widest uppercase text-xs transition-colors duration-300 shadow-md flex items-center justify-center space-x-2"
                >
                  <ShoppingBag size={16} />
                  <span>Add to Shopping Bag</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
