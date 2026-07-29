'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface LuxuryContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'article';
  id?: string;
}

export function LuxuryContainer({ children, className, as: Component = 'section', id }: LuxuryContainerProps) {
  return (
    <Component id={id} className={cn('section-container', className)}>
      {children}
    </Component>
  );
}

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionTitle({ title, subtitle, align = 'center', className }: SectionTitleProps) {
  return (
    <div className={cn(
      'max-w-2xl mb-16',
      align === 'center' && 'mx-auto text-center',
      align === 'right' && 'ml-auto text-right',
      className
    )}>
      {subtitle && (
        <p className="section-subtitle">{subtitle}</p>
      )}
      <h2 className="section-title">{title}</h2>
      <div className={cn('divider-luxury', align === 'center' && 'divider-luxury-center', align === 'right' && 'ml-auto')} />
    </div>
  );
}

interface SectionPaddingProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionPadding({ children, className, id }: SectionPaddingProps) {
  return (
    <section id={id} className={cn('section-padding', className)}>
      {children}
    </section>
  );
}
