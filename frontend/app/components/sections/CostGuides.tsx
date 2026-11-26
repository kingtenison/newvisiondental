import Link from "next/link";
import { ArrowRight } from "lucide-react";

const guides = [
  ["/blog/how-much-do-braces-cost-ghana", "How much do braces cost in Ghana?"],
  ["/blog/dental-clinic-price-list-ghana-2026", "Full dental clinic price list (2026)"],
  ["/blog/how-much-does-teeth-whitening-cost-ghana", "Teeth whitening cost in Ghana"],
  ["/blog/how-much-do-veneers-cost-ghana", "Veneers cost in Ghana"],
  ["/blog/tooth-extraction-cost-ghana", "Tooth extraction cost in Ghana"],
  ["/blog/how-much-do-dental-implants-cost-ghana", "Dental implant cost in Ghana"],
] as const;

export default function CostGuides({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-8" : "py-16"} aria-labelledby="cost-guides-heading">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 id="cost-guides-heading" className="text-2xl md:text-3xl font-bold text-[#1A4FAD] mb-6">
            Dental cost guides for 2026
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guides.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start justify-between gap-3 bg-white rounded-xl border border-[#E8B830]/15 p-5 hover:border-[#E8B830]/40 hover:shadow-md transition-all"
              >
                <span className="text-sm font-semibold text-[#1A4FAD] group-hover:text-[#E8B830] transition-colors">{label}</span>
                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-[#E8B830] group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
