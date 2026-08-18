import type { Metadata } from "next";
import { CATEGORIES, ARTISTS } from "@/data/fankarData";
import CategoryClient from "@/components/CategoryClient";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryTitle = category ? category.name : slug.replace(/-/g, " ").toUpperCase();

  return {
    title: `Book ${categoryTitle} in Pakistan - Top Artists & Singers | Fankar Online`,
    description: `Book top ${categoryTitle} in Pakistan for corporate galas, weddings, and concerts. Verified availability, official quotes, and technical sound rider support on Fankar Online.`,
    keywords: [
      `${categoryTitle} Pakistan`,
      `Book ${categoryTitle} Lahore Karachi Islamabad`,
      "Pakistani Artists Booking",
      "Fankar Online Categories"
    ],
    openGraph: {
      title: `Book ${categoryTitle} in Pakistan | Fankar Online`,
      description: category?.description || `Explore top verified ${categoryTitle} for events in Pakistan.`,
      url: `https://fankaronline.com/artist-category/${slug}/`,
    },
    alternates: {
      canonical: `https://fankaronline.com/artist-category/${slug}/`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const category = CATEGORIES.find((c) => c.slug === slug);

  const categoryTitle = category ? category.name : slug.replace(/-/g, " ");
  const categoryDesc = category
    ? category.description
    : `Browse verified Pakistani artists and performers in ${categoryTitle}.`;

  const artists = ARTISTS.filter((artist) => {
    if (!category) return true;
    return (
      artist.category.toLowerCase().includes(category.name.toLowerCase()) ||
      (artist.secondaryCategory &&
        artist.secondaryCategory.toLowerCase().includes(category.name.toLowerCase()))
    );
  });

  return (
    <CategoryClient
      category={category}
      artists={artists}
      categoryTitle={categoryTitle}
      categoryDesc={categoryDesc}
    />
  );
}
