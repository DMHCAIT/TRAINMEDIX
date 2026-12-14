import { notFound } from 'next/navigation';
import { LegalPage } from '../../src/components/legal/LegalPage';
import { legalPages } from '../../src/data/legalPages';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export default async function LegalDocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = legalPages[slug];

  if (!page) {
    notFound();
  }

  return <LegalPage page={page} />;
}
