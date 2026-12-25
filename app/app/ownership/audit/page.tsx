import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function AuditPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Digital Asset Audit Framework"
        description="Know what you own, where it lives, who pays for it, who has access — and what happens if your developer disappears."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 lg:mb-32">
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">When to Audit</h4>
            <ul className="space-y-3 text-brand-700 text-sm list-disc list-inside">
              <li>Before signing with a new developer</li>
              <li>Annually, as hygiene</li>
              <li>After a developer leaves or contract ends</li>
              <li>Before migrating infrastructure</li>
              <li>When the business is being sold or acquired</li>
              <li>Students: before enrolling in a bootcamp with code access</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Audit Frequency</h4>
            <table className="table w-full text-sm">
              <thead>
                <tr>
                  <th className="thead text-left">Audit Type</th>
                  <th className="thead text-left">Frequency</th>
                  <th className="thead text-left">Owner</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-brand-100">
                  <td className="py-2 font-medium text-brand-900">Access review</td>
                  <td className="py-2 text-brand-700">Quarterly</td>
                  <td className="py-2 text-brand-700">Client + Privex Labs</td>
                </tr>
                <tr className="border-b border-brand-100">
                  <td className="py-2 font-medium text-brand-900">Full asset audit</td>
                  <td className="py-2 text-brand-700">Annually</td>
                  <td className="py-2 text-brand-700">Client</td>
                </tr>
                <tr className="border-b border-brand-100">
                  <td className="py-2 font-medium text-brand-900">Backup restore test</td>
                  <td className="py-2 text-brand-700">Quarterly</td>
                  <td className="py-2 text-brand-700">Privex Labs</td>
                </tr>
                <tr className="border-b border-brand-100">
                  <td className="py-2 font-medium text-brand-900">Domain expiry check</td>
                  <td className="py-2 text-brand-700">Monthly</td>
                  <td className="py-2 text-brand-700">Client</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Red Flags — Stop and Investigate</h4>
            <ul className="space-y-3 text-brand-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Developer registered the domain in their name
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Developer created hosting under their company account
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Developer holds the only admin access to GitHub
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Client doesn't know monthly hosting cost
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Developer says "just give me your password"
              </li>
              <li className="flex items-start gap-2">
                <span className="text-danger font-bold">⚠</span>
                Student paid for code access but hasn't received repo invite/download
              </li>
            </ul>
          </div>
        </div>
      </div>

      <SectionTitle title="Asset Register — Track Everything" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-xs">
          <thead>
            <tr>
              <th className="thead">Asset</th>
              <th className="thead">Provider</th>
              <th className="thead">Account Owner</th>
              <th className="thead">Email Used</th>
              <th className="thead">Monthly Cost</th>
              <th className="thead">Who Pays</th>
              <th className="thead">MFA Enabled?</th>
              <th className="thead">Renewal Date</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Domain</td>
              <td className="py-2 text-brand-700">Namecheap</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">hello@biz.com</td>
              <td className="py-2 text-brand-700">₦8,000/yr</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">2027-03</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Hosting</td>
              <td className="py-2 text-brand-700">Vercel</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">hello@biz.com</td>
              <td className="py-2 text-brand-700">$20/mo</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">Monthly</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Repository</td>
              <td className="py-2 text-brand-700">GitHub</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">hello@biz.com</td>
              <td className="py-2 text-brand-700">Free</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">N/A</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Payments</td>
              <td className="py-2 text-brand-700">Paystack</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">hello@biz.com</td>
              <td className="py-2 text-brand-700">1.5%/txn</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">N/A</td>
            </tr>
          </tbody>
        </table>
        <p className="text-brand-500 text-xs mt-3">
          Maintain this register for every client project. Update it quarterly.
        </p>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/ownership/providers">
          View Service Provider Requirements
        </Button>
      </div>
    </div>
  );
}
