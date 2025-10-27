import { notFound } from "next/navigation";
import { Metadata } from "next";
import { caseStudyPages, totalPages } from "@/data/caseStudy";
import { PageShell } from "@/components/PageShell";

type PageProps = {
  params: { pageNumber: string };
};

export async function generateStaticParams() {
  return caseStudyPages.map((page) => ({ pageNumber: page.pageNumber.toString() }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pageNumber } = params;
  const page = caseStudyPages.find(
    (section) => section.pageNumber.toString() === pageNumber,
  );

  if (!page) {
    return {
      title: "Case Study Page",
    };
  }

  return {
    title: `${page.pageNumber}. ${page.title} – Data Storage Security in Private Cloud`,
    description: page.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { pageNumber } = params;
  const page = caseStudyPages.find(
    (section) => section.pageNumber.toString() === pageNumber,
  );

  if (!page) {
    notFound();
  }

  return (
    <PageShell title={page.title} pageNumber={page.pageNumber}>
      {page.content}
      <div className="mt-8 text-right text-sm text-slate-600">
        Total Pages: {totalPages}
      </div>
    </PageShell>
  );
}
