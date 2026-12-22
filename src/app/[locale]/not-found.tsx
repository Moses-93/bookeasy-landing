import { useTranslations } from 'next-intl';

import Brand from '@/components/ui/Brand';
import Footer from '@/components/ui/Footer';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <header className="border-border bg-card sticky top-0 z-20 border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Brand href="/" />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-accent-foreground mb-3 font-mono text-xs font-semibold tracking-[0.2em] uppercase">
          {t('eyebrow')}
        </p>
        <h1 className="font-display text-foreground max-w-md text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {t('title')}
        </h1>
        <p className="text-muted-foreground mt-3 max-w-md text-sm text-pretty sm:text-base">
          {t('description')}
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring rounded-xl px-6 py-3.5 text-sm font-semibold shadow-sm transition-[background-color,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none">
            {t('cta')}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
