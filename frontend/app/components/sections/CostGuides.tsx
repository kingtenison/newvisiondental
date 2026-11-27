import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COST_GUIDES } from "@/app/lib/constants/cost-guides";

export default function CostGuides({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-8" : "py-16"} aria-labelledby="cost-guides-heading">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 id="cost-guides-heading" className="text-2xl md:text-3xl font-bold text-[#1A4FAD] mb-6">
            Dental cost guides for 2026
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COST_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex items-start justify-between gap-3 bg-white rounded-xl border border-[#E8B830]/15 p-5 hover:border-[#E8B830]/40 hover:shadow-md transition-all"
              >
                <span className="text-sm font-semibold text-[#1A4FAD] group-hover:text-[#E8B830] transition-colors">{guide.label}</span>
                <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-[#E8B830] group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
