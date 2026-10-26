import type { ReactNode } from 'react';

export function SectionCard({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`rounded-[2rem] border border-white/10 bg-white/10 ${className}`}>
      {children}
    </section>
  );
}
