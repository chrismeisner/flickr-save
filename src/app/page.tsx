export default function Home() {
  const chromeStoreUrl =
    "https://chromewebstore.google.com/detail/flickr-save";

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black text-sm font-semibold">
            FS
          </div>
          <div>
            <p className="text-base font-semibold">Flickr Save</p>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm text-neutral-700">
          <a className="transition hover:text-black" href="/privacy">
            Privacy
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 px-6 pb-16">
        <section className="flex w-full flex-col justify-center gap-6 py-12 sm:py-16">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Save Flickr photos in one click without leaving the page.
          </h1>
          <p className="max-w-3xl text-lg text-neutral-700">
            Flickr Save adds a small download panel on Flickr photo pages so you
            can grab the original file immediately—no extra tabs, scripts, or
            accounts.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              href={chromeStoreUrl}
              target="_blank"
              rel="noreferrer"
            >
              Add to Chrome
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t border-black/10 px-6 pb-10 pt-8 text-sm text-neutral-600">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>Flickr Save keeps the original quality from Flickr, fast.</p>
          <div className="flex items-center gap-4">
            <a
              className="transition hover:text-black"
              href={chromeStoreUrl}
              target="_blank"
              rel="noreferrer"
            >
              Chrome Web Store
            </a>
            <a className="transition hover:text-black" href="/privacy">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
