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
    <div className="flex min-h-screen flex-col bg-white text-black">
      <main className="mx-auto flex w-full max-w-5xl flex-1 px-6 py-16">
        <div className="w-full space-y-12">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Privacy
            </p>
            <h1 className="text-4xl font-semibold leading-tight">
              Flickr Save – Privacy Policy
            </h1>
            <p className="text-sm text-neutral-600">
              Last updated: <span className="font-semibold">{lastUpdated}</span>
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Summary</h2>
            <p className="text-lg text-neutral-700">
              Flickr Save does not collect, store, or transmit any personal data.
              All processing happens locally in your browser.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">What the extension does</h2>
            <ul className="list-disc space-y-2 pl-5 text-lg text-neutral-700">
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
            <h2 className="text-xl font-semibold">Permissions use</h2>
            <ul className="space-y-3">
              {permissions.map((permission) => (
                <li
                  key={permission.name}
                  className="rounded-lg border border-neutral-200 bg-white p-4"
                >
                  <p className="text-sm font-semibold text-neutral-900">
                    {permission.name}
                  </p>
                  <p className="mt-1 text-base text-neutral-700">
                    {permission.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Data collection and sharing</h2>
            <p className="text-lg text-neutral-700">
              The extension does not collect, log, store, transmit, or share any
              personal information or browsing data. No analytics or third-party
              services are used.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Children’s data</h2>
            <p className="text-lg text-neutral-700">
              The extension is not directed to children under 13 and does not
              collect personal data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Contact</h2>
            <p className="text-lg text-neutral-700">
              If you have questions, contact{" "}
              <a
                className="font-semibold text-black underline underline-offset-4 transition hover:text-neutral-700"
                href="mailto:support@flickrsave.com"
              >
                support@flickrsave.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Changes</h2>
            <p className="text-lg text-neutral-700">
              If this policy changes, an updated version will be posted at this
              page with a new “Last updated” date.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

