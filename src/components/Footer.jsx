import { useState } from 'react';
import { Compass, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  return (
    <footer className="bg-charcoal text-cream pt-20 pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Info & Newsletter */}
          <div className="md:col-span-5 text-left space-y-6">
            <h3 className="font-serif text-2xl tracking-[0.25em] font-medium text-cream">
              AURELIA
            </h3>
            <p className="text-cream/60 font-light text-xs md:text-sm leading-relaxed max-w-sm">
              Discover timeless furniture that transforms every space into a masterpiece. Sign up to receive exclusive releases, design guides, and private sales.
            </p>
            
            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="max-w-md">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <div className="relative flex border-b border-gold/40 focus-within:border-gold pb-1.5 transition-colors duration-300">
                <input
                  type="email"
                  id="newsletter-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-transparent text-cream border-none w-full text-xs font-light tracking-wide focus:outline-none placeholder:text-cream/40"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="text-gold hover:text-cream transition-colors duration-300 pl-2"
                >
                  {subscribed ? <Check size={16} /> : <ArrowRight size={16} />}
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-gold font-medium block mt-2 animate-fade-in">
                  Thank you! You are now subscribed to the Aurelia registry.
                </span>
              )}
            </form>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Quick Links */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs font-light text-cream/70">
              <li>
                <a href="#best-sellers" className="hover:text-gold transition-colors">Luxury Living Room</a>
              </li>
              <li>
                <a href="#best-sellers" className="hover:text-gold transition-colors">Master Bedroom</a>
              </li>
              <li>
                <a href="#best-sellers" className="hover:text-gold transition-colors">Modern Dining Space</a>
              </li>
              <li>
                <a href="#best-sellers" className="hover:text-gold transition-colors">Executive Home Office</a>
              </li>
              <li>
                <a href="#collections" className="hover:text-gold transition-colors">Accent & Decor Pieces</a>
              </li>
            </ul>
          </div>

          {/* Client Care & Info */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-xs font-light text-cream/70">
              <li>
                <a href="#contact" className="hover:text-gold transition-colors">Showroom Appointments</a>
              </li>
              <li>
                <a href="#home" className="hover:text-gold transition-colors">White-Glove Delivery Info</a>
              </li>
              <li>
                <a href="#home" className="hover:text-gold transition-colors">Returns & Exchanges</a>
              </li>
              <li>
                <a href="#home" className="hover:text-gold transition-colors">Care & Maintenance Guide</a>
              </li>
              <li>
                <a href="#home" className="hover:text-gold transition-colors">5-Year Structural Warranty</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Panel */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-[10px] text-cream/40 font-light tracking-wide order-2 sm:order-1">
            &copy; 2026 Aurelia Furniture. All rights reserved. &middot; Made for luxury living.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-6 order-1 sm:order-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Link"
              className="text-cream/50 hover:text-gold transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"/>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Link"
              className="text-cream/50 hover:text-gold transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest Link"
              className="text-cream/50 hover:text-gold transition-colors"
            >
              <Compass size={18} strokeWidth={1.5} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Link"
              className="text-cream/50 hover:text-gold transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
