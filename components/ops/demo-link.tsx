'use client';

import { event as gaEvent } from '@/lib/gtag';
import { OPS_DEMO_URL } from '@/lib/ops.config';

interface DemoLinkProps {
  className?: string;
  children: React.ReactNode;
}

/** Botão "Ver demo". Não renderiza nada sem NEXT_PUBLIC_OPS_DEMO_URL. */
export function DemoLink({ className, children }: DemoLinkProps): React.ReactElement | null {
  if (!OPS_DEMO_URL) return null;
  return (
    <a
      href={OPS_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => gaEvent('ops_demo_click')}
    >
      {children}
    </a>
  );
}
