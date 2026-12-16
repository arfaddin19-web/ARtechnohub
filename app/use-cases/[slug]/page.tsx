import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SeoLandingPage from '../../components/SeoLandingPage';
import { USE_CASES, getUseCase } from '../data';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const u = getUseCase(slug);
    if (!u) return { title: 'Use case not found' };
    return {
      title: u.metaTitle,
      description: u.description,
      keywords: u.keywords,
      alternates: { canonical: `/use-cases/${slug}/` },
      openGraph: {
        type: 'website',
        url: `https://mpossoftware.com.np/use-cases/${slug}/`,
        siteName: 'MPOS',
        title: u.metaTitle,
        description: u.description,
        images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: u.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: u.metaTitle,
        description: u.description,
        images: ['https://mpossoftware.com.np/og-image.png'],
      },
    };
  });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUseCase(slug);
  if (!u) notFound();

  return (
    <SeoLandingPage
      eyebrow={u.eyebrow}
      h1={u.h1}
      intro={u.intro}
      url={`https://mpossoftware.com.np/use-cases/${slug}/`}
      sections={u.sections}
      table={u.table}
      faq={u.faq}
      links={[
        ...u.links,
        { href: '/use-cases/', label: 'All Use Cases' },
      ]}
    />
  );
}
