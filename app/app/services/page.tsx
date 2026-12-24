import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";
import { CATEGORIES, getServicesByCategory } from "@/lib/services";

export default function ServicesPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Our services"
        description="Every service includes transparent pricing, disclosed recurring costs, risks, ownership options and a maintenance plan."
      />

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 lg:mb-28">
        {CATEGORIES.map((cat) => {
          const services = getServicesByCategory(cat.key);
          const from = Math.min(...services.map((s) => s.startingPriceNGN));
          return (
            <Link
              key={cat.key}
              href={`/services/${cat.key}`}
              className="card p-8 hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center text-accent font-bold text-lg group-hover:bg-accent group-hover:text-white transition-colors">
                  {cat.name.charAt(0)}
                </span>
                <span className="badge badge-outline ml-auto">{services.length} services</span>
              </div>
              <h3 className="heading-md mb-2">{cat.name}</h3>
              <p className="text-brand-700 text-sm leading-relaxed mb-6">{cat.description}</p>
              <div className="mt-auto pt-4 border-t border-brand-800/10">
                <span className="text-sm font-semibold text-brand-900">From ₦{from.toLocaleString()}</span>
                <span className="text-xs text-brand-500 ml-2">(estimate)</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* All services list */}
      <div className="container">
        <h2 className="heading-lg mb-8">All services</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...CATEGORIES].flatMap((cat) =>
            getServicesByCategory(cat.key).map((s) => (
              <Link
                key={s.id}
                href={`/services/${cat.key}/${s.id}`}
                className="card p-6 hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="badge badge-soft">{cat.name}</span>
                  <span className="text-xs font-bold text-brand-900">₦{s.startingPriceNGN.toLocaleString()}</span>
                </div>
                <h3 className="heading-md mb-2">{s.name}</h3>
                <p className="text-brand-600 text-sm leading-relaxed mb-4 flex-1">
                  {s.tagline}
                </p>
                <div className="mt-auto pt-4 border-t border-brand-800/10 flex items-center justify-between">
                  <span className="text-xs text-brand-500">{s.estimatedTimeline}</span>
                  <span className="text-sm font-medium text-accent">View details →</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
