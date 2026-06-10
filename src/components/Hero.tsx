export default function Hero() {
  return (
    <section className="bg-linen min-h-[90vh] flex flex-col pt-8 pb-[56px] md:pb-[96px]">
      <div className="max-w-[1100px] w-full mx-auto px-6 mb-12 md:mb-20">
        <nav className="flex justify-between items-center">
          <div className="font-serif italic text-[24px] text-walnut">Brand Name</div>
          <div className="hidden md:flex space-x-10 font-sans text-[13px] uppercase tracking-[0.1em] font-medium text-walnut">
            <a href="#" className="hover:text-clay transition-colors">Shop</a>
            <a href="#" className="hover:text-clay transition-colors">About</a>
            <a href="#" className="hover:text-clay transition-colors">Custom Orders</a>
            <a href="#" className="hover:text-clay transition-colors">Contact</a>
          </div>
        </nav>
      </div>

      <div className="max-w-[1100px] w-full mx-auto px-6 grid md:grid-cols-[55%_45%] gap-12 md:gap-8 items-center flex-grow">
        <div className="space-y-8 pr-0 md:pr-12">
          <span className="inline-block font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone">Handmade in Germany</span>
          <h1 className="font-serif italic text-6xl md:text-[80px] leading-[1.05] text-walnut">
            Made by hand.<br />
            Worn with love.
          </h1>
          <p className="font-sans text-[16px] md:text-[17px] leading-[1.75] text-walnut/90 font-light max-w-[420px]">
            Beaded bracelets, rings, and jewelry crafted one piece at a time — with real materials and genuine care.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <button className="bg-clay hover:bg-clay/90 text-white px-8 py-4 rounded font-sans text-[13px] uppercase tracking-[0.1em] font-medium transition-colors">
              Shop the Collection &rarr;
            </button>
            <a href="#making" className="text-clay hover:text-clay/80 font-sans text-[13px] uppercase tracking-[0.1em] font-medium underline underline-offset-4 transition-colors">
              How we make them
            </a>
          </div>
          <p className="font-sans text-[11px] uppercase tracking-[0.1em] font-medium text-stone pt-2 flex items-center gap-2">
            <span className="text-clay">✦</span> Free shipping on orders over €45
          </p>
        </div>
        <div className="relative h-[60vh] md:h-[80vh] w-full rounded-[12px] overflow-hidden shadow-[0_6px_28px_rgba(42,26,14,0.07)] md:-mt-16">
           <img src="https://placehold.co/800x1200/F5F0E8/9C8E82?text=Hands+Jewelry" alt="Close-up of hands wearing beaded rings and bracelets" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
