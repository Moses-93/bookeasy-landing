import { useTranslations } from 'next-intl';

import Brand from '@/components/ui/Brand';
import Footer from '@/components/ui/Footer';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBFB] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-[#2C050C]/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Brand href="/" />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-[#8F5E66] uppercase">
          {t('eyebrow')}
        </p>
        <h1 className="font-display max-w-md text-3xl font-semibold tracking-tight text-balance text-[#2C050C] sm:text-4xl md:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-md text-sm text-pretty text-[#5A3D42] sm:text-base">
          {t('description')}
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="rounded-xl bg-[#2B030A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-[background-color,box-shadow] duration-150 hover:bg-[#1C0105] focus-visible:ring-2 focus-visible:ring-[#2B030A] focus-visible:ring-offset-2 focus-visible:outline-none">
            {t('cta')}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
