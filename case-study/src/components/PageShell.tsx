import Link from "next/link";
import { totalPages } from "@/data/caseStudy";

type PageShellProps = {
  title: string;
  pageNumber: number;
  children: React.ReactNode;
};

export function PageShell({ title, pageNumber, children }: PageShellProps) {
  const prevPage = pageNumber > 1 ? pageNumber - 1 : null;
  const nextPage = pageNumber < totalPages ? pageNumber + 1 : null;

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <header className="mb-8 border-b border-slate-300 pb-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-slate-600">
              Case Study · Cloud Computing (SPPU)
            </p>
            <h1 className="text-2xl font-bold">{title}</h1>
          </div>
          <div className="flex gap-2 text-sm">
            <Link
              href="/"
              className="rounded border border-slate-300 bg-white px-3 py-1 text-slate-700 hover:bg-slate-100"
            >
              Table of Contents
            </Link>
            <span className="rounded border border-slate-300 bg-white px-3 py-1 font-semibold">
              Page {pageNumber} of {totalPages}
            </span>
          </div>
        </div>
      </header>
      <article className="prose max-w-none text-justify text-slate-800">
        {children}
      </article>
      <footer className="mt-10 flex flex-col gap-3 border-t border-slate-300 pt-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          &copy; {new Date().getFullYear()} Savitribai Phule Pune University · Department of Computer Engineering
        </div>
        <div className="flex gap-3">
          {prevPage && (
            <Link
              href={`/page/${prevPage}`}
              className="rounded border border-slate-300 bg-white px-3 py-1 hover:bg-slate-100"
            >
              ← Page {prevPage}
            </Link>
          )}
          {nextPage && (
            <Link
              href={`/page/${nextPage}`}
              className="rounded border border-slate-300 bg-white px-3 py-1 hover:bg-slate-100"
            >
              Page {nextPage} →
            </Link>
          )}
        </div>
      </footer>
    </main>
  );
}
