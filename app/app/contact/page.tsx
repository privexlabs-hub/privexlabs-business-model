"use client";

import { useState } from "react";
import { SectionTitle, Button } from "@/components/ui";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission; wired to backend in a later phase
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSent(true);
  };

  return (
    <div className="section">
      <div className="container">
        {sent ? (
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-success/10 text-success mb-6 mx-auto">
              ✓
            </div>
            <h2 className="heading-lg mb-4">Message sent</h2>
            <p className="text-brand-700 mb-8">
              Thank you. We'll respond within 1–2 business days.
            </p>
            <Button asChild>
              <a href="/">Back to home</a>
            </Button>
          </div>
        ) : (
          <>
            <SectionTitle
              title="Get in touch"
              description="Discuss your project, request a proposal, or ask about pricing."
            />
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label">Full name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="input"
                    placeholder="e.g. Adeola Okafor"
                  />
                </div>
                <div>
                  <label className="label">Work email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="input"
                    placeholder="adeola@company.com"
                  />
                </div>
                <div>
                  <label className="label">Organisation</label>
                  <input
                    name="organisation"
                    className="input"
                    placeholder="e.g. Lagos Retail Ltd"
                  />
                </div>
                <div>
                  <label className="label">Service interest</label>
                  <select name="interest" className="input">
                    <option>Website development</option>
                    <option>Custom software</option>
                    <option>AI engineering</option>
                    <option>Workflow automation</option>
                    <option>Infrastructure & managed services</option>
                    <option>Not sure — need advice</option>
                  </select>
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    className="input"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </form>
              <div className="space-y-8">
                <div className="card p-6">
                  <h3 className="heading-md mb-4">Other ways to reach us</h3>
                  <p className="text-brand-700 text-sm mb-4">
                    We're based in Nigeria and serve clients across Africa and
                    internationally.
                  </p>
                  <ul className="space-y-4 text-brand-700 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="text-accent font-bold">✉</span>
                      hello@privexlabs.example
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent font-bold">📍</span>
                      Lagos, Nigeria
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent font-bold">🌐</span>
                      NGN & USD billing supported
                    </li>
                  </ul>
                </div>
                <div className="card p-6 border-l-4 border-accent">
                  <h3 className="heading-md mb-4">Request a proposal</h3>
                  <p className="text-brand-700 text-sm mb-4">
                    Use the pricing engine to configure your project, then
                    submit an enquiry — no registration required.
                  </p>
                  <Button href="/pricing" asChild>
                    Open the pricing engine
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
