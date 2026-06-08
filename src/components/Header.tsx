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
    <Link
      href={href}
      className={
        active ? 'font-semibold underline' : 'text-gray-600 hover:text-black'
      }
    >
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="border-b bg-white px-4 py-3">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <Link href="/" className="text-lg font-bold">
          FE_day6-7
        </Link>
        <nav className="flex gap-5 text-sm">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/countries">Countries</NavLink>
          <NavLink href="/map">Map</NavLink>
        </nav>
      </div>
    </header>
  );
}
