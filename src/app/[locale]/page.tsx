import { notFound } from 'next/navigation';
import Site from './Site';

export function generateStaticParams() { return [{ locale: 'ar' }, { locale: 'en' }]; }

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'ar' && locale !== 'en') notFound();
  return <Site initialLang={locale} />;
}
