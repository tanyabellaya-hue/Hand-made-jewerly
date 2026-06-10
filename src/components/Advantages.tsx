import { Circle, Leaf, Diamond, Package } from 'lucide-react';

const advantages = [
  {
    icon: Circle,
    title: "100% Handmade",
    text: "Made by hand — no machines, no batches."
  },
  {
    icon: Leaf,
    title: "Natural Materials",
    text: "Czech glass, Japanese seed beads, sterling silver."
  },
  {
    icon: Diamond,
    title: "Made to Order",
    text: "Your piece starts when you order — always fresh."
  },
  {
    icon: Package,
    title: "Gift-Ready",
    text: "Every order arrives in beautiful, reusable packaging."
  }
];

export default function Advantages() {
  return (
    <section className="bg-surface border-t border-rule py-[56px] md:py-[96px]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {advantages.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center space-y-5">
                <div className="w-12 h-12 flex items-center justify-center text-clay">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif italic text-2xl text-walnut">{adv.title}</h3>
                <p className="text-walnut/70 leading-[1.75] text-[15px] font-light max-w-[200px]">{adv.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
