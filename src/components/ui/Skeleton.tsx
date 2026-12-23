import React from 'react';

type SkeletonGroupProps = React.HTMLAttributes<HTMLDivElement>;
type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Single-layer shimmer container for grouped visual skeleton placeholders.
 * Hidden from assistive technology; expose loading state on a persistent
 * parent container (`aria-busy`) and a sibling live region (`role="status"`).
 */
export const SkeletonGroup: React.FC<SkeletonGroupProps> = ({
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:-translate-x-full after:animate-[skeleton-shimmer_1.6s_ease-in-out_infinite] after:bg-gradient-to-r after:from-transparent after:via-white/65 after:to-transparent motion-reduce:after:hidden ${className}`}
      {...props}>
      {children}
    </div>
  );
};

/**
 * Static placeholder shape meant to be composed inside a SkeletonGroup.
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className = '', ...props }) => {
  return <div aria-hidden="true" className={`bg-muted rounded-xl ${className}`} {...props} />;
};

export default Skeleton;
