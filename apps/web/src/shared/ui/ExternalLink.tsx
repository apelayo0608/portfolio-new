import { ExternalLink as ExternalLinkIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="ext-link" href={href} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <ExternalLinkIcon aria-hidden="true" size={16} strokeWidth={1.75} />
    </a>
  );
}
