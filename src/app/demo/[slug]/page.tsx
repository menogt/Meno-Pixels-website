import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDemoSlugs, getDemoBySlug } from "@/data/demos";
import DemoScreeningClient from "@/components/DemoScreeningClient";

interface DemoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDemoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);
  if (!demo) {
    return {
      title: "Private Screening Not Found | MENOPIXELS.STUDIO",
    };
  }
  return {
    title: `Private Screening for ${demo.brandName} | MENOPIXELS.STUDIO`,
    description: `${demo.productName}: ${demo.category}. Custom AI identity preservation and 9:16 commercial cut.`,
    robots: { index: false, follow: false },
  };
}

export default async function DemoScreeningPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);

  if (!demo) {
    notFound();
  }

  return <DemoScreeningClient demo={demo} />;
}
