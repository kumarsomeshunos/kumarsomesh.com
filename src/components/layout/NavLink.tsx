"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; children: React.ReactNode };

/** Marks itself as current on its own page and on every page below it. */
export function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const current =
    pathname === href
      ? "page"
      : pathname.startsWith(`${href}/`)
        ? "true"
        : undefined;

  return (
    <Link href={href} aria-current={current}>
      {children}
    </Link>
  );
}
