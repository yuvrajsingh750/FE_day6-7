'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const active = path === href;

  return (
    <Link href={href} className={active ? 'nav-link active' : 'nav-link'}>
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">
          FE_day6-7
        </Link>
        <nav className="site-nav">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/countries">Countries</NavLink>
          <NavLink href="/map">Map</NavLink>
        </nav>
      </div>
    </header>
  );
}
