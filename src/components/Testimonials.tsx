import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "I ordered a bracelet as a birthday gift and it arrived in the most thoughtful packaging. My friend cried. I've never given a better gift.",
    name: "Lena M.",
    city: "Berlin"
  },
  {
    text: "The quality is remarkable. I've worn mine every day for four months — not one bead lost, not one colour faded.",
    name: "Sophie K.",
    city: "Munich"
  },
  {
    text: "I described a colour I had in mind and they created exactly what I imagined. Communication was warm and fast. Ordering again soon.",
    name: "Marie T.",
    city: "Vienna"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-surface py-[56px] md:py-[96px] border-t border-rule">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone block">Customer Stories</span>
          <h2 className="font-serif italic text-4xl md:text-[52px] text-walnut leading-[1.2]">Worn and loved<br/>across Europe.</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-linen rounded-[12px] p-10 shadow-[0_6px_28px_rgba(42,26,14,0.07)] flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <p className="font-serif italic text-xl leading-[1.75] text-walnut mb-10">"{t.text}"</p>
              </div>
              <div>
                <div className="flex gap-1 mb-4 text-clay">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="font-sans text-[14px] text-walnut font-medium">
                  — {t.name}, <span className="text-stone font-light">{t.city}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="font-sans text-[12px] uppercase tracking-[0.1em] font-medium text-stone flex items-center justify-center gap-3">
            <span className="flex gap-1 text-clay"><Star size={12} fill="currentColor" strokeWidth={0}/><Star size={12} fill="currentColor" strokeWidth={0}/><Star size={12} fill="currentColor" strokeWidth={0}/><Star size={12} fill="currentColor" strokeWidth={0}/><Star size={12} fill="currentColor" strokeWidth={0}/></span>
            <span>Loved by 200+ customers across Europe</span>
          </p>
        </div>
      </div>
    </section>
  );
}
