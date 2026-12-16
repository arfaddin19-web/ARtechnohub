import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SeoLandingPage from '../../components/SeoLandingPage';
import { FEATURES, getFeature } from '../data';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const f = getFeature(slug);
    if (!f) return { title: 'Feature not found' };
    return {
      title: f.metaTitle,
      description: f.description,
      keywords: f.keywords,
      alternates: { canonical: `/features/${slug}/` },
      openGraph: {
        type: 'website',
        url: `https://mpossoftware.com.np/features/${slug}/`,
        siteName: 'MPOS',
        title: f.metaTitle,
        description: f.description,
        images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: f.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: f.metaTitle,
        description: f.description,
        images: ['https://mpossoftware.com.np/og-image.png'],
      },
    };
  });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();

  return (
    <SeoLandingPage
      eyebrow={f.eyebrow}
      h1={f.h1}
      intro={f.intro}
      url={`https://mpossoftware.com.np/features/${slug}/`}
      sections={f.sections}
      table={f.table}
      faq={f.faq}
      links={[
        ...f.links,
        { href: '/features/', label: 'All Features' },
      ]}
    />
  );
}
