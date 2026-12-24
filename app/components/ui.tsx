import Link from "next/link";

export function Button({
  children,
  className = "",
  type = "button",
  disabled,
  onClick,
  asChild = false,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  asChild?: boolean;
  href?: string;
}) {
  if (asChild) {
    return (
      <Link href={href || "#"} className={`btn-primary ${className}`} passHref legacyBehavior>
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn-primary ${className}`}
    >
      {children}
    </button>
  );
}

export function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
      <span className="badge badge-soft mb-3 inline-block">Privex Labs</span>
      <h2 className="heading-xl mb-4">{title}</h2>
      {description && <p className="subtitle">{description}</p>}
    </div>
  );
}

export function FeatureGrid({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <div key={i} className="card p-6">
          <h3 className="heading-md mb-2">{item.title}</h3>
          <p className="text-brand-700 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  featured = false,
  cta,
}: {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
  cta: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col rounded-2xl border p-8 shadow-sm transition-shadow hover:shadow-md ${
      featured
        ? "border-accent bg-accent-light relative ring-2 ring-accent/20"
        : "border-brand-800/10 bg-white"
    }`}>
    {featured && (
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg bg-accent px-3 py-0.5 text-xs font-bold text-white uppercase tracking-wider">
        Most popular
      </span>
    )}
    <h3 className="heading-lg mb-2">{title}</h3>
    <div className="flex items-baseline gap-1 mb-1">
      <span className="text-4xl font-bold text-brand-900">{price}</span>
      <span className="text-brand-500">{period}</span>
    </div>
    <p className="text-brand-600 leading-relaxed mb-6">{description}</p>
    <ul className="space-y-3 mb-8 flex-1">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-brand-700">
          <span className="text-accent font-bold">✓</span>
          {f}
        </li>
      ))}
    </ul>
    <div>{cta}</div>
  </div>
  );
}
