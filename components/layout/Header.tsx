'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Mail, X } from 'lucide-react';
import { profile } from '@/config/profile';
import { navigation } from '@/config/navigation';
import { Mark } from '@/components/ui/Mark';
import { SiteLink } from '@/components/ui/SiteLink';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [home, ...rest] = navigation;
  const contact = rest.at(-1)!;
  const current = (href: string) =>
    (href === '/' ? path === href : path.startsWith(href.slice(0, -1))) ? 'page' : undefined;
  useEffect(() => {
    const menu = dialog.current!;
    menu.close();
    const media = matchMedia('(min-width: 901px)');
    const close = () => {
      if (media.matches) menu.close();
    };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, [path]);
  const brand = (
    <SiteLink
      className="brand"
      aria-label={profile.name + ' home'}
      href={home.href}
      onClick={() => dialog.current?.close()}
    >
      <Mark />
      {profile.name}
    </SiteLink>
  );
  return (
    <header className="site-header">
      <div className="wrap header-line">
        {brand}
        <nav className="desktop-nav" aria-label="Primary">
          {navigation.slice(0, -1).map((item) => (
            <SiteLink
              className="nav-link"
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
            >
              {item.name}
            </SiteLink>
          ))}
        </nav>
        <div className="header-end">
          <SiteLink
            href={contact.href}
            aria-current={current(contact.href)}
            className="pill contact-link"
            data-magnet
          >
            <Mail size={16} />
            {contact.name}
          </SiteLink>
          <button
            className="menu-trigger"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <dialog ref={dialog} id="menu" aria-label="Navigation" onClose={() => setOpen(false)}>
        <div className="wrap header-line">
          {brand}
          <button
            className="menu-trigger"
            aria-label="Close navigation"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap">
          {navigation.map((item, index) => (
            <SiteLink
              key={item.href}
              className="mobile-link"
              style={{ animationDelay: index * 35 + 'ms' }}
              onClick={() => dialog.current?.close()}
              href={item.href}
              aria-current={current(item.href)}
            >
              {item.name}
            </SiteLink>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
