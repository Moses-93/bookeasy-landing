import ReactMarkdown from 'react-markdown';

import type { Components } from 'react-markdown';

const MarkdownComponents: Components = {
  h1: ({ children, ...props }) => (
    <h1
      className="text-foreground scroll-mt-24 pt-1 text-xl font-semibold tracking-tight sm:text-3xl"
      {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="text-muted-foreground scroll-mt-24 pt-4 text-xs font-semibold tracking-[0.14em] uppercase"
      {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="text-foreground scroll-mt-24 pt-5 text-base font-semibold tracking-tight sm:text-xl"
      {...props}>
      {children}
    </h3>
  ),
  p: ({ children, ...props }) => (
    <p
      className="text-muted-foreground text-sm leading-7 whitespace-pre-line sm:text-base sm:leading-8"
      {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul className="text-muted-foreground list-disc space-y-2 pl-6" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="text-muted-foreground list-decimal space-y-2 pl-6" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="text-sm leading-7 whitespace-pre-line sm:text-base" {...props}>
      {children}
    </li>
  ),
  hr: ({ ...props }) => <hr className="border-border my-7" {...props} />,
  a: ({ href, children, ...props }) => (
    <a
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer noopener' : undefined}
      className="decoration-muted-foreground/50 hover:text-foreground underline underline-offset-2"
      {...props}>
      {children}
    </a>
  ),
  strong: ({ children, ...props }) => (
    <strong className="text-foreground font-semibold" {...props}>
      {children}
    </strong>
  ),
};

export const SharedMarkdownRenderer = ({ markdown }: { markdown: string }) => {
  return <ReactMarkdown components={MarkdownComponents}>{markdown}</ReactMarkdown>;
};
