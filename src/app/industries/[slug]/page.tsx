import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QTM_INDUSTRIES_CATALOG, getIndustryBySlug } from "@/data/industries";
import { IndustryDetailPageExperience } from "@/components/industries/IndustryDetailPageExperience";

interface IndustrySlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return QTM_INDUSTRIES_CATALOG.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustrySlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return {
      title: "Industry Not Found | Quantum Terra Minerals™",
    };
  }
  return {
    title: `${industry.name} | Quantum Terra Minerals™`,
    description: `${industry.shortIntro} Contact QTM to discuss your application requirements.`,
  };
}

export default async function IndustryDetailPage({
  params,
}: IndustrySlugPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return <IndustryDetailPageExperience industry={industry} />;
}
