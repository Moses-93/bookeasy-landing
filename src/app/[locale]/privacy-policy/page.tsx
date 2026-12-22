import fs from 'node:fs/promises';
import path from 'node:path';

import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';

import Brand from '@/components/ui/Brand';
import Footer from '@/components/ui/Footer';
import { SharedMarkdownRenderer } from '@/components/ui/MarkdownContent';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Політика конфіденційності',
  description: 'Політика конфіденційності та захисту персональних даних сервісу BOOKEASY.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Політика конфіденційності — BOOKEASY',
    description: 'Політика конфіденційності та захисту персональних даних сервісу BOOKEASY.',
    url: 'https://bookeasy.com.ua/privacy-policy',
  },
};

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'uk') {
    permanentRedirect('/privacy-policy');
  }

  const filePath = path.join(process.cwd(), 'src/content/legal/privacy.md');
  const markdown = await fs.readFile(filePath, 'utf-8');

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <header className="border-border bg-card sticky top-0 z-20 border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Brand href="/" />
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none">
              На головну
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <article>
          <SharedMarkdownRenderer markdown={markdown} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
