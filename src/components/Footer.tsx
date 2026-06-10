export default function Footer() {
  return (
    <footer className="bg-[#2A1A0E] text-linen py-[56px] md:py-[96px]">
      <div className="max-w-[1100px] mx-auto px-6 grid md:grid-cols-[1.5fr_1fr_1fr] gap-12 md:gap-8 mb-16">
        <div className="space-y-4 pr-12">
           <h2 className="font-serif italic text-3xl">Brand Name</h2>
           <p className="font-light text-[16px] text-linen/70 leading-[1.75]">
             Handmade with care.<br/>Shipped with love.
           </p>
        </div>
        
        <div className="space-y-6">
          <h3 className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone">Studio</h3>
          <ul className="space-y-4 font-light text-[15px]">
            <li><a href="#" className="hover:text-clay transition-colors">Shop</a></li>
            <li><a href="#" className="hover:text-clay transition-colors">About the Studio</a></li>
            <li><a href="#" className="hover:text-clay transition-colors">Custom Orders</a></li>
            <li><a href="#" className="hover:text-clay transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-clay transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="font-sans text-[11px] uppercase tracking-[0.14em] font-medium text-stone">Social</h3>
          <ul className="space-y-4 font-light text-[15px]">
             <li><a href="#" className="hover:text-clay transition-colors">Instagram</a></li>
             <li><a href="#" className="hover:text-clay transition-colors">Pinterest</a></li>
             <li><a href="#" className="hover:text-clay transition-colors">Etsy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1100px] mx-auto px-6 pt-12 border-t border-linen/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] font-light text-linen/50">
         <p>
           © {new Date().getFullYear()} Brand Name. All rights reserved.
         </p>
         <div className="flex gap-6">
           <a href="#" className="hover:text-clay transition-colors">Privacy Policy</a>
           <a href="#" className="hover:text-clay transition-colors">Impressum</a>
         </div>
      </div>
    </footer>
  );
}
