import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function DocumentationStandardsPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Documentation Standards"
        description="Every Privex Labs project produces documented artifacts at every phase — stored, named, reviewed, and retained so nothing is lost when teams change."
      />

      <SectionTitle title="Documentation by Project Phase" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 lg:mb-32">
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Discovery</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Discovery notes</li>
              <li>Requirements specification</li>
              <li>Technical feasibility</li>
              <li>Estimate</li>
              <li>Proposal</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Design</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Wireframes</li>
              <li>UI mockups</li>
              <li>Design approval</li>
              <li>Information architecture</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Development</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Technical architecture</li>
              <li>API documentation</li>
              <li>Database schema</li>
              <li>Environment template (.env.example)</li>
              <li>CI/CD configuration</li>
              <li>Change log</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Testing</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Test plan</li>
              <li>Test results</li>
              <li>Bug log</li>
              <li>UAT sign-off</li>
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Deployment</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Deployment guide</li>
              <li>Smoke test results</li>
              <li>Production deployment record</li>
              <li>Go-live checklist</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Handover</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Handover package</li>
              <li>User manual</li>
              <li>Admin manual</li>
              <li>Infrastructure inventory</li>
              <li>Backup &amp; restoration instructions</li>
              <li>Dependency inventory</li>
              <li>Model &amp; dataset documentation</li>
            </ul>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Maintenance</h4>
            <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
              <li>Monthly service report</li>
              <li>Patch compliance report</li>
              <li>Backup test results</li>
              <li>Incident reports</li>
              <li>Renewal reminders</li>
              <li>Security findings</li>
            </ul>
          </div>
        </div>
      </div>

      <SectionTitle title="Document Naming Convention" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <p className="text-brand-700 text-sm leading-relaxed mb-4">
          Every document follows this naming pattern:
        </p>
        <div className="font-mono text-sm bg-brand-50 p-4 rounded-lg border border-brand-100 mb-4">
          [project-id]-[phase]-[document-name]-[version].[ext]
        </div>
        <p className="text-brand-700 text-sm leading-relaxed mb-4">
          Example: `prj-001-discovery-requirements-spec-v1.2.pdf`
        </p>
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Component</th>
              <th className="thead text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">project-id</td>
              <td className="py-2 text-brand-700">Unique project identifier (e.g., prj-001)</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">phase</td>
              <td className="py-2 text-brand-700">discovery, design, development, testing, deployment, handover, maintenance</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">document-name</td>
              <td className="py-2 text-brand-700">Short, descriptive name (lowercase, hyphens)</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">version</td>
              <td className="py-2 text-brand-700">v1.0, v1.1, v2.0 (major.minor)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionTitle title="Review & Retention" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <h4 className="heading-md mb-4">Review Cadence</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Review Type</th>
                <th className="thead text-left">Frequency</th>
                <th className="thead text-left">Owner</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-brand-100">
                <td className="py-2 font-medium text-brand-900">Internal review</td>
                <td className="py-2 text-brand-700">Before client delivery</td>
                <td className="py-2 text-brand-700">PM</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Client review</td>
                <td className="py-2 text-brand-700">Per milestone</td>
                <td className="py-2 text-brand-700">Client</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Quarterly review</td>
                <td className="py-2 text-brand-700">Every 3 months (maintenance)</td>
                <td className="py-2 text-brand-700">PM</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Annual review</td>
                <td className="py-2 text-brand-700">Every 12 months</td>
                <td className="py-2 text-brand-700">PM</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-4">Retention Periods</h4>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="thead text-left">Document Type</th>
                <th className="thead text-left">Retention</th>
                <th className="thead text-left">Owner</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Plans, SOWs, contracts</td>
                <td className="py-2 text-brand-700">7 years</td>
                <td className="py-2 text-brand-700">PM</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Invoices, payments</td>
                <td className="py-2 text-brand-700">7 years</td>
                <td className="py-2 text-brand-700">Finance</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Change logs, incidents</td>
                <td className="py-2 text-brand-700">3 years</td>
                <td className="py-2 text-brand-700">PM / DevOps</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-2 font-medium text-brand-900">Source code &amp; documentation</td>
                <td className="py-2 text-brand-700">Indefinite (client owns)</td>
                <td className="py-2 text-brand-700">Client + Privex Labs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card p-7 border border-brand-100 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">Pre-Delivery Checklist</h4>
        <p className="text-brand-700 text-sm leading-relaxed mb-4">
          Before any document is delivered to a client:
        </p>
        <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
          <li>Document uses approved naming convention</li>
          <li>Document stored in correct location</li>
          <li>No plaintext credentials in document</li>
          <li>Version number included</li>
          <li>Date and author included</li>
          <li>Audience-appropriate language</li>
          <li>Client has access (if client-facing)</li>
          <li>Backup exists</li>
        </ul>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/contact">
          Discuss Your Documentation Needs
        </Button>
      </div>
    </div>
  );
}
