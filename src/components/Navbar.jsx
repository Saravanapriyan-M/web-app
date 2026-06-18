import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search, User, ChevronDown } from 'lucide-react';

export default function Navbar({ onCartOpen, cartItemsCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'Living Room', href: '#best-sellers' },
    { name: 'Bedroom', href: '#best-sellers' },
    { name: 'Dining', href: '#best-sellers' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass py-4 shadow-sm border-b border-gold/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="font-serif text-2xl tracking-[0.25em] font-medium text-charcoal hover:text-gold transition-colors duration-300"
          >
            AURELIA
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm tracking-widest uppercase text-charcoal/80 hover:text-gold transition-colors duration-300 font-medium relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <button
              aria-label="Search Catalog"
              className="text-charcoal/80 hover:text-gold transition-colors duration-300 p-1 hidden sm:block"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              aria-label="Account Profile"
              className="text-charcoal/80 hover:text-gold transition-colors duration-300 p-1 hidden sm:block"
            >
              <User size={20} strokeWidth={1.5} />
            </button>

            {/* Shopping Bag Icon with Count Bubble */}
            <button
              onClick={onCartOpen}
              aria-label="Open Shopping Cart"
              className="text-charcoal/80 hover:text-gold transition-colors duration-300 p-1 relative flex items-center"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-cream text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-charcoal/80 hover:text-gold transition-colors duration-300 p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Glassmorphism backdrop) */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[73px] bottom-0 z-40 bg-cream/98 backdrop-blur-lg transform transition-transform duration-500 ease-in-out border-t border-gold/10 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-8 h-full pb-20">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg tracking-[0.2em] uppercase font-serif text-charcoal hover:text-gold transition-colors duration-300"
            >
              {item.name}
            </a>
          ))}
          <div className="flex space-x-8 pt-4 border-t border-gold/10 w-2/3 justify-center">
            <button className="flex items-center space-x-2 text-charcoal/70 hover:text-gold font-medium uppercase text-xs tracking-wider">
              <Search size={18} />
              <span>Search</span>
            </button>
            <button className="flex items-center space-x-2 text-charcoal/70 hover:text-gold font-medium uppercase text-xs tracking-wider">
              <User size={18} />
              <span>Account</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
