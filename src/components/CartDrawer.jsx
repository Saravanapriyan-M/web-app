import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, Plus, Minus, CreditCard, Gift } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, checkout, success
  const [orderNumber, setOrderNumber] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = 0; // Free white glove delivery
  const total = subtotal - discount + shipping;

  const handleCheckout = () => {
    setCheckoutStep('checkout');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsCheckingOut(true);
    setTimeout(() => {
      setOrderNumber('AU-' + Math.floor(100000 + Math.random() * 900000));
      setCheckoutStep('success');
      setIsCheckingOut(false);
      onClearCart();
    }, 2000);
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'AURELIA10') {
      setPromoApplied(true);
    }
  };

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-xs transition-opacity"
          />

          {/* Sliding Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-cream border-l border-gold/15 flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-gold/10 flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-charcoal flex items-center">
                  <ShoppingBag size={20} className="mr-2 text-gold" />
                  <span>Shopping Bag</span>
                </h3>
                <button
                  onClick={() => {
                    onClose();
                    // Reset steps on close
                    setTimeout(() => setCheckoutStep('cart'), 500);
                  }}
                  className="text-charcoal/60 hover:text-charcoal p-1"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6">
                
                {/* STEP 1: SHOPPING BAG VIEW */}
                {checkoutStep === 'cart' && (
                  <>
                    {cartItems.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center text-charcoal/50">
                        <ShoppingBag size={48} strokeWidth={1} className="mb-4 text-gold/60" />
                        <p className="text-sm font-light">Your shopping bag is currently empty.</p>
                        <button
                          onClick={onClose}
                          className="mt-6 text-xs uppercase tracking-widest text-gold border-b border-gold/50 pb-0.5 hover:text-charcoal hover:border-charcoal transition-colors duration-300 font-semibold"
                        >
                          Continue Shopping
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex space-x-4 border-b border-gold/5 pb-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-24 object-cover bg-charcoal shrink-0 border border-gold/10"
                            />
                            <div className="flex-1 flex flex-col justify-between text-left">
                              <div>
                                <h4 className="text-sm font-semibold text-charcoal">{item.name}</h4>
                                <span className="text-xs text-charcoal/50 font-light block mt-0.5">
                                  {item.dimensions}
                                </span>
                              </div>

                              <div className="flex items-center justify-between">
                                {/* Quantity Toggles */}
                                <div className="flex items-center border border-gold/20 rounded">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 hover:bg-beige/40 text-charcoal/60"
                                    disabled={item.quantity <= 1}
                                  >
                                    <Minus size={12} />
                                  </button>
                                  <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 hover:bg-beige/40 text-charcoal/60"
                                  >
                                    <Plus size={12} />
                                  </button>
                                </div>

                                {/* Price & Delete */}
                                <div className="flex items-center space-x-3">
                                  <span className="text-sm font-serif font-semibold text-walnut">
                                    {formatPrice(item.price * item.quantity)}
                                  </span>
                                  <button
                                    onClick={() => onRemoveItem(item.id)}
                                    className="text-charcoal/40 hover:text-red-800 transition-colors p-1"
                                    title="Remove item"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Promo Code Apply */}
                        <div className="pt-4 border-t border-gold/10">
                          <label className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/70 mb-2 text-left">
                            Apply Promo Code (Use <span className="text-gold font-bold">AURELIA10</span> for 10% off)
                          </label>
                          <div className="flex space-x-2">
                            <input
                              type="text"
                              placeholder="PROMO CODE"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              disabled={promoApplied}
                              className="flex-1 bg-white border border-gold/20 focus:border-gold rounded px-3 py-2 text-xs focus:outline-none uppercase"
                            />
                            <button
                              onClick={applyPromo}
                              disabled={promoApplied || !promoCode}
                              className="px-4 py-2 bg-charcoal text-cream text-xs uppercase tracking-wider font-medium hover:bg-charcoal-light disabled:opacity-50"
                            >
                              Apply
                            </button>
                          </div>
                          {promoApplied && (
                            <span className="text-[10px] text-green-700 font-semibold block mt-1.5 text-left">
                              Promo code applied successfully! 10% Discount included.
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* STEP 2: CHECKOUT INFO FORM */}
                {checkoutStep === 'checkout' && (
                  <form onSubmit={handlePlaceOrder} className="space-y-6 text-left">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-gold border-b border-gold/10 pb-2">
                      Shipping & Payment details
                    </h4>
                    
                    <div>
                      <label htmlFor="address" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                        Delivery Address
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white border border-gold/20 focus:border-gold rounded px-3 py-2.5 text-xs focus:outline-none"
                        placeholder="123 Luxury Lane, Apt 4B"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full bg-white border border-gold/20 focus:border-gold rounded px-3 py-2.5 text-xs focus:outline-none"
                          placeholder="New York"
                        />
                      </div>
                      <div>
                        <label htmlFor="zip" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                          Zip Code
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full bg-white border border-gold/20 focus:border-gold rounded px-3 py-2.5 text-xs focus:outline-none"
                          placeholder="10001"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="card" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                        Credit Card Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          pattern="\d{16}"
                          maxLength="16"
                          className="w-full bg-white border border-gold/20 focus:border-gold rounded pl-10 pr-3 py-2.5 text-xs focus:outline-none"
                          placeholder="4111 2222 3333 4444 (16 digits)"
                        />
                        <CreditCard size={14} className="absolute left-3.5 top-3.5 text-charcoal/40" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          className="w-full bg-white border border-gold/20 focus:border-gold rounded px-3 py-2.5 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-[10px] uppercase tracking-wider font-semibold text-charcoal/80 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          required
                          pattern="\d{3}"
                          maxLength="3"
                          placeholder="123"
                          className="w-full bg-white border border-gold/20 focus:border-gold rounded px-3 py-2.5 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gold/10 text-xs text-charcoal/60 space-y-2">
                      <div className="flex items-center space-x-2 text-gold">
                        <Gift size={14} />
                        <span className="font-semibold uppercase tracking-wider text-[10px]">Aurelia Signature Delivery Included</span>
                      </div>
                      <p className="font-light">
                        Includes premium delivery, unboxing, structural layout, and packing removal.
                      </p>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('cart')}
                        className="w-1/3 py-3 border border-gold/30 text-charcoal text-xs uppercase tracking-wider font-semibold hover:bg-beige/40 text-center"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isCheckingOut}
                        className="w-2/3 py-3 bg-gold text-charcoal hover:bg-gold-dark text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        {isCheckingOut ? 'Processing...' : 'Place Secure Order'}
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: ORDER SUCCESS RECEIPT */}
                {checkoutStep === 'success' && (
                  <div className="flex flex-col items-center justify-center h-full text-center py-6">
                    <CheckCircle size={48} className="text-gold mb-4 animate-bounce" />
                    <h4 className="font-serif text-2xl font-medium text-charcoal mb-2">Order Confirmed</h4>
                    <span className="text-xs text-gold tracking-widest font-bold uppercase mb-4">
                      {orderNumber}
                    </span>
                    <p className="text-xs text-charcoal/80 font-light leading-relaxed max-w-xs mb-6">
                      Thank you for choosing Aurelia. Your order has been placed successfully. A structural concierge will call you shortly to schedule your white-glove delivery date.
                    </p>
                    
                    {/* Invoice detail panel */}
                    <div className="w-full border-t border-b border-gold/10 py-4 mb-6 space-y-2 text-xs font-sans text-left">
                      <div className="flex justify-between">
                        <span className="text-charcoal/60">Estimated Delivery:</span>
                        <span className="font-semibold text-charcoal">5 - 7 Business Days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal/60">Delivery Method:</span>
                        <span className="font-semibold text-charcoal">White-glove Concierge</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onClose();
                        setCheckoutStep('cart');
                      }}
                      className="px-6 py-3 bg-charcoal text-cream hover:bg-charcoal-light text-xs uppercase tracking-widest font-semibold"
                    >
                      Return to Gallery
                    </button>
                  </div>
                )}

              </div>

              {/* Drawer Footer (Accumulated pricing) */}
              {cartItems.length > 0 && checkoutStep === 'cart' && (
                <div className="p-6 border-t border-gold/10 bg-beige/20 space-y-4">
                  <div className="space-y-1.5 text-xs text-charcoal/70 font-sans">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium text-charcoal">{formatPrice(subtotal)}</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-green-700">
                        <span>10% Discount</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>White-Glove Delivery</span>
                      <span className="text-gold uppercase tracking-wider font-semibold">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-sm text-charcoal font-semibold pt-2 border-t border-gold/10 font-serif">
                      <span>Total Amount</span>
                      <span className="text-walnut">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-gold text-charcoal hover:bg-gold-dark font-medium tracking-widest uppercase text-xs transition-colors duration-300 shadow-md flex items-center justify-center space-x-2"
                  >
                    <CreditCard size={14} />
                    <span>Proceed to Checkout</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
