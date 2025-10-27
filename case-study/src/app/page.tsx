import Link from "next/link";
import { caseStudyPages } from "@/data/caseStudy";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-12">
      <header className="mb-10 text-center">
        <p className="text-sm uppercase tracking-wide text-slate-600">
          Savitribai Phule Pune University · Department of Computer Engineering
        </p>
        <h1 className="text-4xl font-bold">Case Study: Data Storage Security in Private Cloud</h1>
        <p className="mt-4 text-base text-slate-700">
          Academic report for the Cloud Computing (SPPU) syllabus. Explore each page to review objectives, architecture,
          implementation, and findings of the study.
        </p>
      </header>
      <section className="rounded-lg border border-slate-300 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Table of Contents</h2>
        <p className="mt-2 text-sm text-slate-600">
          Select a page to view the detailed section. Each page is formatted for 1.5 line spacing and Times New Roman as
          per academic guidelines.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {caseStudyPages.map((section) => (
            <li key={section.slug} className="rounded border border-slate-200 bg-slate-50 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Page {section.pageNumber}
              </p>
              <h3 className="text-lg font-semibold text-slate-800">{section.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{section.summary}</p>
              <Link
                href={`/page/${section.pageNumber}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
              >
                Open Page {section.pageNumber}
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
