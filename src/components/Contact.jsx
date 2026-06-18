import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const showrooms = [
  {
    id: 'sf',
    city: 'San Francisco',
    address: '482 Walnut Boulevard, Suite 100, San Francisco, CA 94107',
    phone: '+1 (800) 450-3848',
    email: 'sf.concierge@aureliafurniture.com',
    hours: 'Mon - Sat: 10:00 AM - 7:00 PM | Sun: 11:00 AM - 6:00 PM',
    mapCoords: { x: 80, y: 150 },
  },
  {
    id: 'ny',
    city: 'New York',
    address: '15 Mercer Street, SoHo, New York, NY 10013',
    phone: '+1 (800) 450-3849',
    email: 'ny.concierge@aureliafurniture.com',
    hours: 'Mon - Sat: 10:00 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM',
    mapCoords: { x: 320, y: 110 },
  },
  {
    id: 'lon',
    city: 'London',
    address: '74 Kensington High Street, London, W8 4SG, UK',
    phone: '+44 20 7946 0958',
    email: 'london.concierge@aureliafurniture.com',
    hours: 'Mon - Fri: 9:30 AM - 6:30 PM | Sat - Sun: 10:00 AM - 5:00 PM',
    mapCoords: { x: 440, y: 80 },
  },
];

export default function Contact() {
  const [activeShowroom, setActiveShowroom] = useState(showrooms[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.name && formState.email) {
      setSubmitted(true);
      setTimeout(() => {
        setFormState({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase block mb-3">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight mb-4">
            Contact & Showrooms
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-charcoal/70 font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Have questions about materials, custom dimensions, or delivery schedules? Our concierge team is at your service.
          </p>
        </div>

        {/* Form and Showroom details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-8 md:p-10 bg-beige/35 border border-gold/10 rounded-lg shadow-sm"
          >
            <h3 className="font-serif text-xl text-charcoal font-medium mb-6">
              Send an Inquiry
            </h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center"
              >
                <CheckCircle size={48} className="text-gold mb-4 animate-bounce" />
                <h4 className="text-lg font-semibold text-charcoal mb-2">Inquiry Submitted</h4>
                <p className="text-xs text-charcoal/60 max-w-xs font-light">
                  Thank you. A concierge representative will review your message and contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-cream border border-gold/20 focus:border-gold px-4 py-3 text-sm focus:outline-none transition-colors duration-300 rounded"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-cream border border-gold/20 focus:border-gold px-4 py-3 text-sm focus:outline-none transition-colors duration-300 rounded"
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-2">
                    Inquiry Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-cream border border-gold/20 focus:border-gold px-4 py-3 text-sm focus:outline-none transition-colors duration-300 rounded"
                    placeholder="Specify the collections or products you are interested in..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-charcoal hover:bg-charcoal-light text-cream font-medium tracking-widest uppercase text-xs transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Send size={14} />
                  <span>Send Concierge Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Showrooms and Interactive Vector Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Showroom branch selector */}
            <div className="flex space-x-4 border-b border-gold/15 pb-3 justify-center sm:justify-start">
              {showrooms.map((showroom) => (
                <button
                  key={showroom.id}
                  onClick={() => setActiveShowroom(showroom)}
                  className={`text-sm font-semibold tracking-widest uppercase pb-2 transition-all duration-300 relative ${
                    activeShowroom.id === showroom.id
                      ? 'text-gold font-bold'
                      : 'text-charcoal/60 hover:text-charcoal'
                  }`}
                >
                  {showroom.city}
                  {activeShowroom.id === showroom.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />
                  )}
                </button>
              ))}
            </div>

            {/* Active Showroom Details */}
            <div className="space-y-4 p-6 bg-beige/35 border border-gold/10 rounded text-left">
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="text-gold mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-semibold text-charcoal">Showroom Address</h4>
                  <p className="text-charcoal/70 font-light mt-0.5">{activeShowroom.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Phone className="text-gold mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-semibold text-charcoal">Concierge Desk</h4>
                  <p className="text-charcoal/70 font-light mt-0.5">{activeShowroom.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Mail className="text-gold mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-semibold text-charcoal">Direct Email</h4>
                  <p className="text-charcoal/70 font-light mt-0.5">{activeShowroom.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Clock className="text-gold mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-semibold text-charcoal">Operating Hours</h4>
                  <p className="text-charcoal/70 font-light mt-0.5">{activeShowroom.hours}</p>
                </div>
              </div>
            </div>

            {/* Interactive Showrooms Vector Map */}
            <div className="relative border border-gold/10 rounded overflow-hidden shadow-sm bg-charcoal/5 h-[240px] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
              
              {/* Graphic Map Outline */}
              <svg width="100%" height="100%" viewBox="0 0 500 220" className="w-full h-full p-6 text-charcoal/20">
                {/* Simulated World/Territory Outline */}
                <path
                  d="M 50 150 Q 80 120 120 150 T 200 120 T 300 130 T 400 90 T 480 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />
                <path
                  d="M 60 180 Q 140 160 220 180 T 360 150 T 460 120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />

                {/* Showroom Markers */}
                {showrooms.map((sr) => {
                  const isActive = activeShowroom.id === sr.id;
                  return (
                    <g
                      key={sr.id}
                      className="cursor-pointer"
                      onClick={() => setActiveShowroom(sr)}
                    >
                      {/* Outer pulse */}
                      {isActive && (
                        <circle
                          cx={sr.mapCoords.x}
                          cy={sr.mapCoords.y}
                          r="16"
                          fill="none"
                          className="stroke-gold animate-ping opacity-60"
                          strokeWidth="1.5"
                        />
                      )}
                      
                      {/* Inner dot */}
                      <circle
                        cx={sr.mapCoords.x}
                        cy={sr.mapCoords.y}
                        r={isActive ? '8' : '5'}
                        fill={isActive ? '#C5A880' : '#1A1A1A'}
                        className="transition-all duration-300"
                      />

                      {/* Text Label */}
                      <text
                        x={sr.mapCoords.x}
                        y={sr.mapCoords.y - 12}
                        textAnchor="middle"
                        className={`text-[9px] font-sans tracking-widest font-semibold uppercase ${
                          isActive ? 'fill-gold font-bold' : 'fill-charcoal/60'
                        }`}
                      >
                        {sr.city}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Float Map Overlay Tag */}
              <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur-md px-3 py-1.5 border border-gold/10 text-[9px] tracking-widest uppercase font-semibold text-charcoal shadow-sm">
                Aurelia Showrooms Locator
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
