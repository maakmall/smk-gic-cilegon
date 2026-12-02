"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({
  href,
  exact,
  children,
  className = "",
  onClick,
}: {
  href: string;
  exact?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname() ?? "";
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const active = exact ? normalized === href : normalized.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={
        className ||
        `relative rounded-full px-4 py-2 text-sm font-semibold transition ${
          active ? "bg-navy-50 text-navy-800" : "text-navy-600 hover:bg-navy-50 hover:text-navy-800"
        }`
      }
    >
      {children}
    </Link>
  );
}
