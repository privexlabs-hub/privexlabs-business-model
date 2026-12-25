import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function ProvidersPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Service Providers & Requirements"
        description="Everything starts with email. Here's how to set up and manage every provider account — and what Privex Labs does vs. what you do."
      />

      <SectionTitle title="The Email Chain" />
      <div className="card p-7 mb-24 lg:mb-32">
        <p className="text-brand-700 text-sm leading-relaxed mb-4">
          A non-technical business owner must establish this chain in order:
        </p>
        <div className="flex flex-col sm:flex-row gap-3 items-center mb-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xs">
                {n}
              </div>
              {n === 1 ? (
                <span className="font-medium text-brand-900">Register domain</span>
              ) : n === 2 ? (
                <span className="font-medium text-brand-900">Create business email</span>
              ) : (
                <span className="font-medium text-brand-900">Open all infrastructure accounts</span>
              )}
              {n < 3 && <span className="text-brand-500 text-sm">→</span>}
            </div>
          ))}
        </div>
        <p className="text-brand-700 text-sm">
          <strong>Why:</strong> If you lose this email, you lose password resets
          for every other account. Secure it with MFA and recovery codes.
        </p>
      </div>

      <SectionTitle title="Business Email vs Transactional Email" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead">Purpose</th>
              <th className="thead">Provider Examples</th>
              <th className="thead">Who Owns</th>
              <th className="thead">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Business email</td>
              <td className="py-2 text-brand-700">Google Workspace, Microsoft 365, Zoho</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Login, password resets, invoices</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Transactional email</td>
              <td className="py-2 text-brand-700">SendGrid, Mailgun, Postmark, Amazon SES</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Password resets, order confirmations</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Marketing email</td>
              <td className="py-2 text-brand-700">Mailchimp, ConvertKit, Brevo</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Separate from transactional for deliverability</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionTitle title="Payment Gateway & Foreign Accounts" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">For Nigerian Businesses</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead">Provider</th>
                <th className="thead">Use Case</th>
                <th className="thead">KYC Required</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Paystack</td>
                <td className="py-2 text-brand-700">Cards, bank transfer, USSD</td>
                <td className="py-2 text-brand-700">Yes (CAC, BVN, ID)</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Flutterwave</td>
                <td className="py-2 text-brand-700">Cards + international</td>
                <td className="py-2 text-brand-700">Yes (CAC, BVN, ID)</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Moniepoint</td>
                <td className="py-2 text-brand-700">Business account + payments</td>
                <td className="py-2 text-brand-700">Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">International / Foreign Currency</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead">Provider</th>
                <th className="thead">Use Case</th>
                <th className="thead">KYC Required</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Payoneer</td>
                <td className="py-2 text-brand-700">USD/EUR/GBP receipts</td>
                <td className="py-2 text-brand-700">Yes</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Wise</td>
                <td className="py-2 text-brand-700">Multi-currency account</td>
                <td className="py-2 text-brand-700">Yes</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Stripe Atlas</td>
                <td className="py-2 text-brand-700">US company + Stripe</td>
                <td className="py-2 text-brand-700">Yes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card p-7 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">Privex Labs' Role vs. Your Role</h4>
        <p className="text-brand-700 text-sm leading-relaxed mb-4">
          We integrate the payment API into your software. We do not open
          merchant accounts for you. We do not handle your KYC documents.
        </p>
        <ul className="space-y-3 text-brand-700 text-sm list-disc list-inside">
          <li>Client creates account with business email</li>
          <li>Client verifies identity (KYC/KYB)</li>
          <li>Client adds payment method</li>
          <li>Client enables MFA and saves recovery codes</li>
          <li>Client invites Privex Labs with limited access (if integration needed)</li>
          <li>Client saves invoices/receipts for tax purposes</li>
        </ul>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/ownership/pricing">
          View Asset Management Pricing
        </Button>
      </div>
    </div>
  );
}
