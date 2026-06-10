import { FormEvent, useState } from 'react';

export default function OrderForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="bg-linen py-[56px] md:py-[96px] border-t border-rule">
       <div className="max-w-[1100px] mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24">
          <div className="flex flex-col justify-between">
             <div>
               <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone block mb-4">Get In Touch</span>
               <h2 className="font-serif italic text-4xl md:text-[52px] text-walnut mb-8 leading-[1.2]">Order, ask,<br/>or just say hello.</h2>
               <div className="space-y-6 text-[16px] md:text-[17px] text-walnut/90 font-light leading-[1.75] mb-12">
                 <p>Not sure what you want? That's exactly where we love to start.</p>
                 <p>Tell us a colour, an occasion, or a feeling — we'll suggest something made just for you. Most orders are ready within 5–7 business days and ship worldwide.</p>
               </div>
             </div>
             
             <div className="space-y-4 text-walnut font-sans text-[14px]">
               <div className="flex items-center gap-3">
                 <span className="text-clay">✉</span>
                 <span>studio@brandname.com</span>
               </div>
               <div className="flex items-center gap-3">
                 <span className="text-clay">📍</span>
                 <span>Made in Germany · Shipped worldwide</span>
               </div>
             </div>
          </div>
          
          <div className="bg-surface p-8 md:p-12 rounded-[12px] shadow-[0_6px_28px_rgba(42,26,14,0.07)] relative">
            {submitted ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-4 p-8">
                <div className="w-16 h-16 bg-sage-tint rounded-full flex items-center justify-center text-sage text-2xl">
                  ✓
                </div>
                <h3 className="font-serif italic text-3xl text-walnut">Thank you</h3>
                <p className="text-walnut/80 text-[15px] font-light max-w-xs leading-relaxed">Thank you — we'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone mb-2">Your Name *</label>
                  <input required type="text" id="name" className="w-full bg-linen border border-rule rounded-[6px] px-4 py-3.5 focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay transition-colors text-[15px] font-light text-walnut" />
                </div>
                <div>
                  <label htmlFor="email" className="block font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone mb-2">Email Address *</label>
                  <input required type="email" id="email" className="w-full bg-linen border border-rule rounded-[6px] px-4 py-3.5 focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay transition-colors text-[15px] font-light text-walnut" />
                </div>
                <div>
                  <label htmlFor="type" className="block font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone mb-2">What interests you?</label>
                  <div className="relative">
                    <select id="type" className="w-full bg-linen border border-rule rounded-[6px] px-4 py-3.5 focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay transition-colors appearance-none font-light text-[15px] text-walnut">
                      <option>A beaded bracelet</option>
                      <option>A beaded ring</option>
                      <option>A beaded necklace</option>
                      <option>A custom piece</option>
                      <option>Not sure yet</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="details" className="block font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone mb-2">Tell us more — colours, occasion, or what you have in mind</label>
                  <textarea id="details" rows={4} className="w-full bg-linen border border-rule rounded-[6px] px-4 py-3.5 focus:outline-none focus:border-clay focus:ring-1 focus:ring-clay transition-colors resize-none text-[15px] font-light text-walnut" />
                </div>
                <button type="submit" className="w-full bg-clay hover:bg-clay/90 text-white rounded-[6px] px-6 py-4 font-sans text-[13px] uppercase tracking-[0.1em] font-medium transition-colors mt-2">
                  Send My Request &rarr;
                </button>
                <p className="text-center font-sans text-[11px] text-stone pt-2">
                  We reply within 24 hours. Your details are never shared.
                </p>
              </form>
            )}
          </div>
       </div>
    </section>
  );
}
