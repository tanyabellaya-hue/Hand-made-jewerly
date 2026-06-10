export default function Categories() {
  return (
    <section className="bg-linen py-[56px] md:py-[96px] border-t border-rule">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone block mb-4">Find Your Piece</span>
          <h2 className="font-serif italic text-4xl md:text-[52px] text-walnut leading-[1.2]">Something made<br />just for you.</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Large card left */}
          <div className="bg-surface rounded-[12px] overflow-hidden shadow-[0_6px_28px_rgba(42,26,14,0.07)] flex flex-col group cursor-pointer transition-transform hover:-translate-y-1">
            <div className="h-[60vh] md:h-[70vh] overflow-hidden relative">
              <div className="absolute top-6 left-6 z-10 bg-surface/90 backdrop-blur px-3 py-1.5 rounded font-sans text-[10px] uppercase tracking-[0.14em] text-walnut font-medium">Bestseller</div>
              <img src="https://placehold.co/800x1000/F5F0E8/9C8E82?text=Bracelet+on+Wrist" alt="Close-up of beaded bracelet on wrist" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-8 flex flex-col items-start gap-4">
              <h3 className="font-serif italic text-3xl text-walnut">Beaded Bracelets</h3>
              <p className="font-light text-[15px] leading-[1.75] text-walnut/80">From delicate single-strand to layered statement pieces. Every bead chosen by hand.</p>
              <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-clay font-medium group-hover:text-walnut transition-colors inline-block mt-2">Shop Bracelets &rarr;</span>
            </div>
          </div>

          {/* Smaller cards right */}
          <div className="flex flex-col gap-8">
            <div className="bg-surface rounded-[12px] overflow-hidden shadow-[0_6px_28px_rgba(42,26,14,0.07)] flex flex-col group cursor-pointer transition-transform hover:-translate-y-1 h-1/2">
              <div className="h-[30vh] overflow-hidden">
                <img src="https://placehold.co/800x600/F5F0E8/9C8E82?text=Fingers+with+Rings" alt="Fingers wearing beaded wrap rings" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8 flex flex-col items-start gap-4 flex-grow justify-center">
                <h3 className="font-serif italic text-3xl text-walnut">Beaded Rings</h3>
                <p className="font-light text-[15px] leading-[1.75] text-walnut/80">Light on your finger. Rich in detail.</p>
                <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-clay font-medium group-hover:text-walnut transition-colors inline-block mt-2">Shop Rings &rarr;</span>
              </div>
            </div>

            <div className="bg-surface rounded-[12px] overflow-hidden shadow-[0_6px_28px_rgba(42,26,14,0.07)] flex flex-col group cursor-pointer transition-transform hover:-translate-y-1 h-1/2">
              <div className="h-[30vh] overflow-hidden">
                <img src="https://placehold.co/800x600/F5F0E8/9C8E82?text=Mixed+Jewelry+Flatlay" alt="Flat-lay of mixed jewelry on linen" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8 flex flex-col items-start gap-4 flex-grow justify-center">
                <h3 className="font-serif italic text-3xl text-walnut">Necklaces & Custom</h3>
                <p className="font-light text-[15px] leading-[1.75] text-walnut/80">Pendants, earrings, and pieces made exactly to your request.</p>
                <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-clay font-medium group-hover:text-walnut transition-colors inline-block mt-2">See More &rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
