import { Link } from '@/i18n/navigation';

interface BrandProps {
  to?: string;
  href?: string;
  dark?: boolean;
  align?: 'center' | 'left';
  className?: string;
}

const Brand = ({ to = '/', href, dark = false, align = 'center', className = '' }: BrandProps) => {
  const fillColor = dark ? '#ffffff' : '#171717';
  const linkHref = href || to;
  const focusClass = dark ? 'focus-visible:outline-white/75' : 'focus-visible:outline-ring';

  if (align === 'left') {
    return (
      <Link
        href={linkHref}
        aria-label="BOOKEASY"
        className={`inline-flex items-center rounded transition-opacity duration-150 hover:opacity-88 focus-visible:outline-2 focus-visible:outline-offset-[3px] active:opacity-72 motion-reduce:transition-opacity ${focusClass} ${className}`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 260 44"
          width="165"
          height="28"
          className="h-7 w-auto">
          <text
            x="0"
            y="54%"
            dominantBaseline="middle"
            textAnchor="start"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="32"
            fontWeight="700"
            letterSpacing="6"
            fill={fillColor}>
            BOOKEASY
          </text>
        </svg>
      </Link>
    );
  }

  return (
    <Link
      href={linkHref}
      aria-label="BOOKEASY"
      className={`inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-[3px] ${focusClass} ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 300 80"
        width="180"
        height="48"
        className="h-10 w-auto sm:h-12">
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="32"
          fontWeight="700"
          letterSpacing="6"
          fill={fillColor}>
          BOOKEASY
        </text>
      </svg>
    </Link>
  );
};

export default Brand;
