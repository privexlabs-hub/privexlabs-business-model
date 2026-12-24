import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTitle, Button } from "@/components/ui";
import { getServicesByCategory, CATEGORIES, ngnToUsd } from "@/lib/services";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.key,
  }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryKey } = await params;
  const category = CATEGORIES.find((c) => c.key === categoryKey);
  const services = getServicesByCategory(categoryKey as any);

  if (!category || !services) {
    notFound();
  }

  return (
    <div className="section">
      <div className="container">
        <nav className="mb-8 flex items-center gap-2 text-xs text-brand-500">
          <Link href="/services" className="hover:text-accent transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-brand-700 font-medium">{category.name}</span>
        </nav>

        <div>
          <span className="badge badge-soft inline-block mb-3">{category.name}</span>
          <h1 className="heading-lg mb-4">{category.name}</h1>
          <p className="text-brand-700 leading-relaxed mb-8">
            {category.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.category}/${service.id}`}
              className="card p-6 hover:shadow-lg transition-shadow flex flex-col group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="badge badge-outline">{service.implementationMethods[0]}</span>
                <span className="text-xs font-bold text-brand-900">
                  ₦{service.startingPriceNGN.toLocaleString()}
                </span>
              </div>
              <h3 className="heading-md mb-2">{service.name}</h3>
              <p className="text-brand-600 text-sm leading-relaxed mb-4 flex-1">
                {service.tagline}
              </p>
              <div className="mt-auto pt-4 border-t border-brand-800/10 flex items-center justify-between">
                <span className="text-xs text-brand-500">{service.estimatedTimeline}</span>
                <span className="text-sm font-medium text-accent">View details →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 lg:mt-20 text-center">
          <Button asChild href="/pricing">
            Configure & Estimate
          </Button>
        </div>
      </div>
    </div>
  );
}
