import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

const SOLUTIONS = [
  {
    title: "E-commerce for SMEs",
    description: "Online store with Paystack/Flutterwave checkout, inventory and order management.",
  },
  {
    title: "Customer support automation",
    description: "AI chatbot and support agent on your knowledge base, with human escalation.",
  },
  {
    title: "Brand content at scale",
    description: "AI Brand Voice Engine for consistent marketing and customer communication.",
  },
  {
    title: "Field service management",
    description: "Booking, scheduling, dispatch and invoicing for service businesses.",
  },
  {
    title: "Internal business portal",
    description: "Role-based CRM, HR and operations dashboard for growing teams.",
  },
];

export default function SolutionsPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Solutions"
        description="Combinations of services tailored to common business needs."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SOLUTIONS.map((s, i) => (
          <Link
            key={i}
            href="/contact"
            className="card p-8 hover:shadow-lg transition-shadow"
          >
            <h3 className="heading-md mb-2">{s.title}</h3>
            <p className="text-brand-700 text-sm leading-relaxed">
              {s.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
              Explore →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
