'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export function SiteLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <Link
      href={href}
      {...props}
      onNavigate={(e) => {
        if (
          pathname.replace(/\/$/, '') === href.split('#')[0].replace(/\/$/, '') ||
          matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          return;
        const page = document.getElementById('main');
        if (!page || !page.animate) return;
        e.preventDefault();
        if (page.dataset.leaving) return;
        page.dataset.leaving = 'true';
        const fade = page.animate([{ opacity: 1 }, { opacity: 0.3, transform: 'translateY(-5px)' }], {
          duration: 135,
          easing: 'ease-in',
          fill: 'forwards',
        });
        fade.onfinish = () => {
          router.push(href);
          delete page.dataset.leaving;
          // Never leave the previous document faded if navigation is cancelled.
          window.setTimeout(() => fade.cancel(), 550);
        };
      }}
    />
  );
}
