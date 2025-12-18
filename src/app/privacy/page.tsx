import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flickr Save – Privacy Policy",
  description:
    "How the Flickr Save Chrome extension handles permissions and data.",
};

const lastUpdated = "2025-12-18";

const permissions = [
  {
    name: "activeTab + scripting",
    detail:
      "Runs a small content script on the current Flickr photo page to read the og:image meta tag.",
  },
  {
    name: "downloads",
    detail: "Saves the discovered image to your device after you click the icon.",
  },
  {
    name: "host access",
    detail: "Limited to https://www.flickr.com/* so it only operates on Flickr.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <main className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Privacy
          </p>
          <h1 className="text-3xl font-semibold text-white">
            Flickr Save – Privacy Policy
          </h1>
          <p className="text-sm text-slate-300">
            Last updated: <span className="font-semibold">{lastUpdated}</span>
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Summary</h2>
          <p className="text-base text-slate-200">
            Flickr Save does not collect, store, or transmit any personal data.
            All processing happens locally in your browser.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">
            What the extension does
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-base text-slate-200">
            <li>Detects the og:image meta tag on Flickr photo detail pages.</li>
            <li>
              Shows a badge indicator on the extension icon to indicate when an
              image is available.
            </li>
            <li>
              When you click the icon on a supported page, it downloads that
              image to your device.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Permissions use</h2>
          <ul className="space-y-3">
            {permissions.map((permission) => (
              <li
                key={permission.name}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
              >
                <p className="text-sm font-semibold text-white">
                  {permission.name}
                </p>
                <p className="mt-1 text-base text-slate-200">
                  {permission.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">
            Data collection and sharing
          </h2>
          <p className="text-base text-slate-200">
            The extension does not collect, log, store, transmit, or share any
            personal information or browsing data. No analytics or third-party
            services are used.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Children’s data</h2>
          <p className="text-base text-slate-200">
            The extension is not directed to children under 13 and does not
            collect personal data.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p className="text-base text-slate-200">
            If you have questions, contact:{" "}
            <a
              className="text-sky-300 underline decoration-sky-500/60 decoration-2 underline-offset-4 transition hover:text-sky-200"
              href="mailto:support@flickrsave.com"
            >
              support@flickrsave.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Changes</h2>
          <p className="text-base text-slate-200">
            If this policy changes, an updated version will be posted at this
            page with a new “Last updated” date.
          </p>
        </section>
      </main>
    </div>
  );
}

