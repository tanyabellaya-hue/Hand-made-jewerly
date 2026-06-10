export default function HandmadeDifference() {
  return (
    <section id="making" className="w-full bg-sage-tint py-[56px] md:py-[96px] border-t border-rule">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative">
             <div className="rounded-[12px] overflow-hidden shadow-[0_6px_28px_rgba(42,26,14,0.07)] aspect-[4/5] bg-linen">
               <img src="https://placehold.co/800x1000/F5F0E8/9C8E82?text=Hands+working" alt="Hands threading beads on a wooden surface" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="space-y-10">
             <div>
               <span className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone block mb-5">The Handmade Difference</span>
               <h3 className="font-serif italic text-4xl md:text-[52px] text-walnut leading-[1.2]">
                  Your piece starts<br />with a single bead.
               </h3>
             </div>
             <div className="space-y-6 text-[16px] md:text-[17px] text-walnut/90 font-light leading-[1.75]">
                <p>
                  We don't work in batches. Every bracelet and ring is started the moment your order arrives — chosen, threaded, and finished with your specific piece in mind.
                </p>
                <p>
                  Our beads come from small specialist suppliers in Europe and Japan. We choose them for colour depth, surface quality, and feel — details most people never think about until they hold the finished piece.
                </p>
                <p>
                  That's what handmade means to us: not a label on the packaging, but a commitment to the time and attention that cannot be automated.
                </p>
             </div>
             
             <div className="pt-2">
               <p className="font-serif italic text-3xl md:text-4xl text-clay leading-[1.3] pl-6 border-l-2 border-clay/30 py-2">
                 "Time and attention<br/>that cannot be automated."
               </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
