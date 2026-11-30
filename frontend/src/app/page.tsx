export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-6 py-16 text-slate-900">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          Frontend Scaffold Ready
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
          KaamFlow
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Voice-first home-maintenance and repair management platform. Base
          Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui setup is
          initialized.
        </p>
      </div>
    </main>
  );
}
