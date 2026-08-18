import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTISTS, SITE_INFO } from "@/data/fankarData";
import ArtistProfileClient from "@/components/ArtistProfileClient";

interface ArtistPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArtistPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const artist = ARTISTS.find((a) => a.slug === slug || a.id === slug);

  if (!artist) {
    return {
      title: "Artist Not Found | Fankar Online",
      description: "Explore top verified singers, comedians, and performers on Fankar Online.",
    };
  }

  return {
    title: `Book ${artist.name} (${artist.category}) - Official Fee & Availability | Fankar Online`,
    description: `Book ${artist.name} in Pakistan & globally for weddings, corporate events & concerts. Check ${artist.name}'s performance setlist, rider details, and direct management fee on Fankar Online.`,
    keywords: [
      `Book ${artist.name}`,
      `${artist.name} live performance fee`,
      `${artist.name} concert booking Pakistan`,
      `${artist.name} songs`,
      `${artist.category} booking Pakistan`,
      "Fankar Online Artist Booking"
    ],
    openGraph: {
      title: `Book ${artist.name} - Online Artist Booking Portal`,
      description: artist.tagline || artist.bio.slice(0, 150),
      images: [
        {
          url: artist.image,
          alt: artist.name,
        },
      ],
      url: `https://fankaronline.com/artist/${artist.slug}/`,
      type: "profile",
    },
    alternates: {
      canonical: `https://fankaronline.com/artist/${artist.slug}/`,
    },
  };
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const artist = ARTISTS.find((a) => a.slug === slug || a.id === slug);

  if (!artist) {
    notFound();
  }

  const relatedArtists = ARTISTS.filter((a) => a.id !== artist.id && a.category === artist.category).slice(0, 3);

  // Schema.org Structured Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": artist.name,
    "jobTitle": artist.category,
    "description": artist.bio,
    "image": artist.image,
    "url": `https://fankaronline.com/artist/${artist.slug}/`,
    "knowsAbout": artist.genres,
    "award": artist.awards,
    "performerIn": {
      "@type": "Event",
      "name": `${artist.name} Live Concert & Performance`,
      "location": {
        "@type": "Place",
        "name": artist.city
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArtistProfileClient artist={artist} relatedArtists={relatedArtists} />
    </>
  );
}
