import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function ClientLifecyclePage() {
  return (
    <div className="section">
      <SectionTitle
        title="Client Lifecycle & Engagement Models"
        description="Whether you're new, returning, or existing — Privex Labs has a clear path for onboarding, delivery, maintenance, renewal, and exit. You always own your assets."
      />

      <SectionTitle title="Which Scenario Fits You?" />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-24 lg:mb-32">
        {[
          {
            title: "New Client<br />New Implementation",
            desc: "Greenfield project — no existing infrastructure or code. Discovery → SOW → Build → Handover.",
            badge: "New client",
          },
          {
            title: "New Client<br />Existing Infrastructure",
            desc: "Brownfield — you already have a domain, hosting, or code. Audit → Adopt → Build.",
            badge: "New client",
          },
          {
            title: "Existing Client<br />Renewal / Expansion",
            desc: "Returning client — maintenance renewal, additional services, or new project scope.",
            badge: "Returning client",
          },
          {
            title: "Existing Client<br />End / Cancel / Finalise",
            desc: "Leaving Privex Labs — handover, data export, access revocation, offboarding.",
            badge: "Existing client",
          },
        ].map((s, i) => (
          <div key={i} className="card p-6">
            <div className="flex items-start gap-2 mb-3">
              <span className="badge badge-outline text-xs">{s.badge}</span>
            </div>
            <h4 className="heading-md mb-2" dangerouslySetInnerHTML={{ __html: s.title }} />
            <p className="text-brand-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: s.desc }} />
          </div>
        ))}
      </div>

      <SectionTitle title="Scenario A: New Client, New Implementation (Greenfield)" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Typical Journey</h4>
          <ol className="list-decimal list-inside space-y-2 text-brand-700 text-sm mb-6">
            <li>Project enquiry via pricing configurator</li>
            <li>Discovery meeting</li>
            <li>Paid discovery (complex scopes)</li>
            <li>Project estimation</li>
            <li>Proposal generation</li>
            <li>Contract execution</li>
            <li>Deposit payment</li>
            <li>Project kickoff</li>
            <li>Design &amp; development</li>
            <li>Internal QA</li>
            <li>Client acceptance testing (UAT)</li>
            <li>Change requests (if any)</li>
            <li>Final payment</li>
            <li>Production deployment</li>
            <li>Training</li>
            <li>Handover</li>
            <li>Warranty period</li>
            <li>Maintenance subscription</li>
          </ol>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Fees That Apply</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Fee Type</th>
                <th className="thead text-left">When Charged</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Implementation fee</td>
                <td className="py-2 text-brand-700">One-time, at project start</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Discovery fee</td>
                <td className="py-2 text-brand-700">Optional, complex scopes</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Deposit</td>
                <td className="py-2 text-brand-700">At contract signing</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Recurring monthly</td>
                <td className="py-2 text-brand-700">From go-live</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Annual renewal</td>
                <td className="py-2 text-brand-700">Year 1+</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">You Own From Day One</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Domain name (registered in your name)</li>
            <li>Source code repository (in your GitHub account)</li>
            <li>Hosting/cloud account (client-owned Model A or Privex Labs-managed Model B)</li>
            <li>Payment gateway merchant account (your KYC)</li>
            <li>Business email (your domain)</li>
            <li>All project documentation and source code</li>
          </ul>
        </div>
      </div>

      <SectionTitle title="Scenario B: New Client, Existing Infrastructure (Brownfield)" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Typical Journey</h4>
          <ol className="list-decimal list-inside space-y-2 text-brand-700 text-sm mb-6">
            <li>Project enquiry via pricing configurator</li>
            <li>Infrastructure audit (paid or complimentary)</li>
            <li>Adoption decision (adopt, rebuild, or hybrid)</li>
            <li>Project estimation</li>
            <li>Proposal generation</li>
            <li>Contract execution</li>
            <li>Deposit payment</li>
            <li>Access inventory</li>
            <li>Access transfer (you invite Privex Labs)</li>
            <li>Assessment &amp; remediation</li>
            <li>Improvements / migration</li>
            <li>Client acceptance testing (UAT)</li>
            <li>Final payment</li>
            <li>Production deployment</li>
            <li>Training &amp; handover</li>
            <li>Maintenance subscription</li>
          </ol>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Fees That Apply</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Fee Type</th>
                <th className="thead text-left">When Charged</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Infrastructure audit</td>
                <td className="py-2 text-brand-700">One-time, before work starts</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Implementation fee</td>
                <td className="py-2 text-brand-700">One-time, improvements/migration</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Deposit</td>
                <td className="py-2 text-brand-700">At contract signing</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Recurring monthly</td>
                <td className="py-2 text-brand-700">From go-live</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What Privex Labs Does NOT Do</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Take over your domain or payment gateway ownership</li>
            <li>Hold plaintext client credentials</li>
            <li>Assume ownership of existing code without written IP transfer</li>
            <li>Promise to fix issues outside agreed scope without a change request</li>
          </ul>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What You Retain</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Domain name (already client-owned)</li>
            <li>Existing source code (client retains ownership)</li>
            <li>Payment gateway merchant account (your KYC)</li>
            <li>All client data (exported and preserved during migration)</li>
          </ul>
        </div>
      </div>

      <SectionTitle title="Scenario C: Existing Client, Renewal / Expansion / Maintenance" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Typical Journey</h4>
          <ol className="list-decimal list-inside space-y-2 text-brand-700 text-sm mb-6">
            <li>Client contacts Privex Labs (renewal, expansion, or new project)</li>
            <li>Review of existing project &amp; contracts</li>
            <li>Discovery for new scope (if expansion)</li>
            <li>Project estimation</li>
            <li>Proposal generation</li>
            <li>Contract execution or amendment</li>
            <li>Deposit payment (if new scope)</li>
            <li>Implementation</li>
            <li>Client acceptance testing (UAT)</li>
            <li>Final payment</li>
            <li>Production deployment</li>
            <li>Maintenance subscription renewal</li>
            <li>Handover of new deliverables</li>
          </ol>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Fee Types</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Fee Type</th>
                <th className="thead text-left">When Charged</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Renewal fee</td>
                <td className="py-2 text-brand-700">Annual, maintenance/SaaS</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Expansion implementation fee</td>
                <td className="py-2 text-brand-700">One-time, new scope</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Deposit</td>
                <td className="py-2 text-brand-700">At contract signing (expansion)</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Recurring monthly</td>
                <td className="py-2 text-brand-700">Ongoing</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Annual renewal</td>
                <td className="py-2 text-brand-700">Year 1+</td>
              </tr>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Usage-based</td>
                <td className="py-2 text-brand-700">Monthly</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What Stays the Same</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Domain name remains client-owned</li>
            <li>Source code repository remains client-owned</li>
            <li>Payment gateway remains client's merchant account</li>
            <li>All existing documentation and handover package remain valid</li>
            <li>Client data remains client's property</li>
          </ul>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Returning Client Benefits</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Faster onboarding (infrastructure already exists)</li>
            <li>Known context (no re-discovery of business)</li>
            <li>Priority scheduling for existing clients</li>
            <li>Possible credit toward implementation (some audits offer credit)</li>
          </ul>
        </div>
      </div>

      <SectionTitle title="Scenario D: Existing Client — End / Cancel / Finalise" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Typical Journey</h4>
          <ol className="list-decimal list-inside space-y-2 text-brand-700 text-sm mb-6">
            <li>Client submits cancellation / exit notice</li>
            <li>Exit interview &amp; reason capture</li>
            <li>Final invoice &amp; settlement</li>
            <li>Final handover package</li>
            <li>Credential rotation</li>
            <li>Data export</li>
            <li>Infrastructure transfer</li>
            <li>DNS handover</li>
            <li>Privex Labs access revoked</li>
            <li>Account closure</li>
            <li>Post-exit support window</li>
          </ol>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What You Receive at Exit</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Item</th>
                <th className="thead text-left">Timeline</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Full handover package</td>
                <td className="py-2 text-brand-700">Within 14 days</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Credential rotation</td>
                <td className="py-2 text-brand-700">Within 7 days</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Data export</td>
                <td className="py-2 text-brand-700">Within 7 days</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Infrastructure transfer</td>
                <td className="py-2 text-brand-700">Within 14 days</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">DNS handover</td>
                <td className="py-2 text-brand-700">Within 7 days</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What Privex Labs Does at Exit</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Revokes all access to client systems within 7 days</li>
            <li>Deletes local copies of client code and credentials</li>
            <li>Logs all revocation actions</li>
            <li>Does not retain client data beyond contract terms</li>
            <li>Does not prevent client from moving to another developer</li>
          </ul>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">What You Can Do After Exit</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>Hire any developer to continue work</li>
            <li>Move infrastructure to any provider</li>
            <li>Use exported data and documentation freely</li>
            <li>No dependency on Privex Labs for ongoing operation (Full IP Transfer)</li>
          </ul>
        </div>
      </div>

      <SectionTitle title="Fast Onboarding &amp; Offboarding" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Fast Onboarding (New Client)</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Accelerator</th>
                <th className="thead text-left">How It Works</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Pre-filled pricing configurator</td>
                <td className="py-2 text-brand-700">Configure project online before discovery</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Paid discovery option</td>
                <td className="py-2 text-brand-700">Complex scopes priced upfront, no ambiguity</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Standard SOW template</td>
                <td className="py-2 text-brand-700">Pre-built templates per service category</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Pre-approved access tiers</td>
                <td className="py-2 text-brand-700">Viewer/Developer/Admin templates ready</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Automated proposal generation</td>
                <td className="py-2 text-brand-700">Generated from pricing engine</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Parallel workstreams</td>
                <td className="py-2 text-brand-700">Discovery + infrastructure setup in parallel</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Fast Offboarding (Existing Client)</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Accelerator</th>
                <th className="thead text-left">How It Works</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Pre-built handover package</td>
                <td className="py-2 text-brand-700">Template-based, populated during project</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Credential rotation procedure</td>
                <td className="py-2 text-brand-700">Documented, secure, timed</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Data export templates</td>
                <td className="py-2 text-brand-700">Standard formats ready</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Access revocation checklist</td>
                <td className="py-2 text-brand-700">Checklist-driven, logged</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Exit notice period</td>
                <td className="py-2 text-brand-700">Defined in contract (e.g., 30 days)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Returning Client Accelerator</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Accelerator</th>
                <th className="thead text-left">How It Works</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Existing infrastructure in place</td>
                <td className="py-2 text-brand-700">No new account setup needed</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Known context</td>
                <td className="py-2 text-brand-700">No re-discovery of business</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Existing access already granted</td>
                <td className="py-2 text-brand-700">No new invitations needed</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Previous handover package available</td>
                <td className="py-2 text-brand-700">Reference documentation already exists</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Priority scheduling</td>
                <td className="py-2 text-brand-700">Existing clients get priority booking</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <SectionTitle title="Fee Summary Across Scenarios" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-xs">
          <thead>
            <tr>
              <th className="thead text-left">Fee Type</th>
              <th className="thead text-left">New Client (New)</th>
              <th className="thead text-left">New Client (Existing Infra)</th>
              <th className="thead text-left">Existing Client (Renewal/Expansion)</th>
              <th className="thead text-left">Existing Client (Exit)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Implementation fee</td>
              <td className="py-2 text-brand-700">Yes (full)</td>
              <td className="py-2 text-brand-700">Yes (improvements/migration)</td>
              <td className="py-2 text-brand-700">Yes (expansion only)</td>
              <td className="py-2 text-brand-700">No</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Discovery fee</td>
              <td className="py-2 text-brand-700">Optional (complex)</td>
              <td className="py-2 text-brand-700">Yes (audit)</td>
              <td className="py-2 text-brand-700">Optional (new scope)</td>
              <td className="py-2 text-brand-700">No</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Deposit</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">Yes</td>
              <td className="py-2 text-brand-700">Yes (expansion)</td>
              <td className="py-2 text-brand-700">No</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Recurring monthly</td>
              <td className="py-2 text-brand-700">From go-live</td>
              <td className="py-2 text-brand-700">From go-live</td>
              <td className="py-2 text-brand-700">Continues</td>
              <td className="py-2 text-brand-700">Stops at exit</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Annual renewal</td>
              <td className="py-2 text-brand-700">Year 1+</td>
              <td className="py-2 text-brand-700">Year 1+</td>
              <td className="py-2 text-brand-700">Continues</td>
              <td className="py-2 text-brand-700">Stops at exit</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Usage-based</td>
              <td className="py-2 text-brand-700">Monthly</td>
              <td className="py-2 text-brand-700">Monthly</td>
              <td className="py-2 text-brand-700">Monthly</td>
              <td className="py-2 text-brand-700">Stops at exit</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Handover fee</td>
              <td className="py-2 text-brand-700">Included</td>
              <td className="py-2 text-brand-700">Included</td>
              <td className="py-2 text-brand-700">Included (new scope)</td>
              <td className="py-2 text-brand-700">Included</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionTitle title="Decision Matrix: Which Scenario Applies?" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Client Situation</th>
              <th className="thead text-left">Recommended Scenario</th>
              <th className="thead text-left">Entry Point</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">First time working with Privex Labs, no existing systems</td>
              <td className="py-2 text-brand-700">Scenario A: New implementation</td>
              <td className="py-2 text-brand-700">Pricing configurator</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">First time with Privex Labs, has existing domain/hosting/code</td>
              <td className="py-2 text-brand-700">Scenario B: Existing infrastructure</td>
              <td className="py-2 text-brand-700">Pricing configurator + audit</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Already worked with Privex Labs, wants more services</td>
              <td className="py-2 text-brand-700">Scenario C: Renewal / expansion</td>
              <td className="py-2 text-brand-700">Contact sales</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Already worked with Privex Labs, wants to leave</td>
              <td className="py-2 text-brand-700">Scenario D: End / cancel / finalise</td>
              <td className="py-2 text-brand-700">Submit exit notice</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/pricing">
          Start Your Project with a Plan
        </Button>
      </div>
    </div>
  );
}
