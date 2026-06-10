export default function Gallery() {
  return (
    <section className="bg-linen py-[56px] md:py-[96px] border-t border-rule">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone block mb-4">The Work</span>
            <h2 className="font-serif italic text-4xl md:text-[52px] text-walnut leading-[1.2]">Made in the studio.<br/>Photographed in real light.</h2>
          </div>
          <p className="font-serif italic text-stone text-[18px] max-w-sm mt-6 md:mt-0 leading-relaxed text-left md:text-right">
            No filters. No staging.<br/>Every photo taken by the window to show you exactly what you'll receive.
          </p>
        </div>
        
        <div className="columns-1 md:columns-2 gap-8 space-y-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-[12px] shadow-[0_6px_28px_rgba(42,26,14,0.07)] break-inside-avoid">
               <img 
                  src={`https://placehold.co/800x${i % 2 === 0 ? '1200' : '800'}/F5F0E8/9C8E82?text=Detail+${i}`} 
                  alt={`Handmade beaded piece — detail shot ${i}`} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.04]" 
                />
               <div className="absolute inset-0 bg-walnut/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-surface text-clay px-5 py-2.5 rounded text-[11px] font-sans uppercase tracking-[0.14em] font-medium shadow-sm transition-transform translate-y-2 group-hover:translate-y-0 flex items-center gap-2">♡ View</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
