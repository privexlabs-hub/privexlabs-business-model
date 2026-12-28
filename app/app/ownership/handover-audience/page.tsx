import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function HandoverAudiencePage() {
  return (
    <div className="section">
      <SectionTitle
        title="Handover — Built for Every Audience"
        description="Not everyone needs the same information. Privex Labs delivers the right handover package to every stakeholder — business owners, developers, infrastructure managers, non-technical staff, and students."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-24 lg:mb-32">
        {[
          {
            title: "Business Owner",
            desc: "Domain ownership, recurring costs, support contacts, renewal dates, break-glass access, exit instructions.",
          },
          {
            title: "Developer",
            desc: "Repo access, API docs, env template, deployment guide, DB schema, testing docs, architecture diagram.",
          },
          {
            title: "Infrastructure Manager",
            desc: "Cloud account, DNS records, SSL certs, server inventory, monitoring setup, backup config, security groups.",
          },
          {
            title: "Non-Technical Staff",
            desc: "User manual, admin manual, training session, support contacts, FAQ, who-to-call card.",
          },
          {
            title: "Student / Member",
            desc: "Course access, code repo or ZIP download, community access, kit download, certificate, support contact.",
          },
        ].map((s, i) => (
          <div key={i} className="card p-6">
            <h4 className="heading-md mb-2">{s.title}</h4>
            <p className="text-brand-700 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <SectionTitle title="Handover Timeline" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Phase</th>
              <th className="thead text-left">Timing</th>
              <th className="thead text-left">Owner</th>
              <th className="thead text-left">Deliverable</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Pre-handover planning</td>
              <td className="py-2 text-brand-700">2 weeks before contract end</td>
              <td className="py-2 text-brand-700">PM</td>
              <td className="py-2 text-7g-400">Handover plan agreed</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Repository transfer</td>
              <td className="py-2 text-brand-700">Week 1</td>
              <td className="py-2 text-brand-700">Tech lead</td>
              <td className="py-2 text-7g-400">Client has repo access</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Credential rotation</td>
              <td className="py-2 text-brand-700">Week 1</td>
              <td className="py-2 text-brand-700">DevOps</td>
              <td className="py-2 text-7g-400">Client has new credentials</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Documentation delivery</td>
              <td className="py-2 text-brand-700">Week 1–2</td>
              <td className="py-2 text-brand-700">PM</td>
              <td className="py-2 text-7g-400">All audience-appropriate docs</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Infrastructure transfer</td>
              <td className="py-2 text-brand-700">Week 2–3</td>
              <td className="py-2 text-brand-700">DevOps</td>
              <td className="py-2 text-7g-400">Client has cloud/DNS access</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Training session</td>
              <td className="py-2 text-brand-700">Week 2</td>
              <td className="py-2 text-brand-700">Trainer</td>
              <td className="py-2 text-7g-400">Staff trained</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Final validation</td>
              <td className="py-2 text-brand-700">Week 4</td>
              <td className="py-2 text-brand-700">PM + Client</td>
              <td className="py-2 text-7g-400">Handover sign-off</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Access revoked</td>
              <td className="py-2 text-brand-700">Week 4</td>
              <td className="py-2 text-brand-700">Client</td>
              <td className="py-2 text-7g-400">Privex Labs access removed</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Post-handover support</td>
              <td className="py-2 text-brand-700">30 days (per contract)</td>
              <td className="py-2 text-brand-700">Privex Labs</td>
              <td className="py-2 text-7g-400">Support window active</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionTitle title="What Documents Must Follow Each Handover" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Document</th>
              <th className="thead text-left">Business Owner</th>
              <th className="thead text-left">Technical Staff</th>
              <th className="thead text-left">Infrastructure Manager</th>
              <th className="thead text-left">Non-Technical Staff</th>
              <th className="thead text-left">Student</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Ownership summary</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Source code access</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Required (if purchased)</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">API documentation</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Infrastructure inventory</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">User manual</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Support contacts</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-brand-700">Required</td>
            </tr>
            <tr className="border-b border-white/10">
              <td className="py-2 font-medium text-brand-900">Exit / migration plan</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-brand-700">Required</td>
              <td className="py-2 text-7g-400">Optional</td>
              <td className="py-2 text-7g-400">Optional</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/contact">
          Discuss Your Handover Needs
        </Button>
      </div>
    </div>
  );
}
