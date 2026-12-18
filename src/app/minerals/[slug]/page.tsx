import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QTM_MINERAL_GALLERY, getMineralBySlug } from "@/data/qtm";
import { MineralDetailPageExperience } from "@/components/minerals/MineralDetailPageExperience";

interface MineralSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return QTM_MINERAL_GALLERY.map((mineral) => ({
    slug: mineral.slug,
  }));
}

export async function generateMetadata({
  params,
}: MineralSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const mineral = getMineralBySlug(slug);
  if (!mineral) {
    return {
      title: "Mineral Not Found | Quantum Terra Minerals™",
    };
  }
  return {
    title: `${mineral.name} | The Mineral Gallery | Quantum Terra Minerals™`,
    description: `${mineral.gallerySummary} Contact QTM for product specifications.`,
  };
}

export default async function MineralDetailPage({
  params,
}: MineralSlugPageProps) {
  const { slug } = await params;
  const mineral = getMineralBySlug(slug);

  if (!mineral) {
    notFound();
  }

  return <MineralDetailPageExperience mineral={mineral} />;
}
