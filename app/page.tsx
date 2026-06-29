const STATUS = {
  phase: "Phase 0 — Foundation",
  shipped: [
    "Repo + CI (lint · typecheck · test · build)",
    "Next.js 15 · TypeScript · Tailwind v4",
    "Static export deployed to staging",
    "Zod-validated env + secrets handling",
    "Anthropic SDK pre-wired for Phase 1",
  ],
  next: "Phase 1 (AFI-3) — Claude API vertical slice, end to end.",
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-8 px-6 py-16">
      <header className="flex flex-col gap-3">
        <span className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Afi
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Hello, world.
        </h1>
        <p className="text-lg text-neutral-400">
          The foundation is live. {STATUS.phase}.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Shipped
        </h2>
        <ul className="flex flex-col gap-2">
          {STATUS.shipped.map((item) => (
            <li key={item} className="flex items-center gap-3 text-neutral-200">
              <span aria-hidden className="text-emerald-400">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <footer className="text-neutral-500">
        <p>Next: {STATUS.next}</p>
      </footer>
    </main>
  );
}
