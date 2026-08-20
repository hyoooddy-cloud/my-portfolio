"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const portfolioNavigation = [
  { href: "/personal", label: "Personal" },
  { href: "/professional", label: "Professional" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-white text-neutral-950">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 md:px-10">
          <Link
            href="/"
            className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-950"
          >
            Ryo
          </Link>

          <nav className="flex items-center gap-2 sm:gap-4" aria-label="Main navigation">
            <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-100 p-1">
              {portfolioNavigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.06em] transition sm:px-4 sm:text-xs sm:tracking-[0.12em] ${
                      active
                        ? "bg-white text-neutral-950 shadow-sm"
                        : "text-neutral-500 hover:text-neutral-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              className={`border-l border-neutral-200 pl-3 text-[10px] font-medium uppercase tracking-[0.06em] transition sm:pl-5 sm:text-xs sm:tracking-[0.12em] ${
                isActive("/about")
                  ? "text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-950"
              }`}
            >
              About
            </Link>
          </nav>
        </div>
      </header>
      <div className="h-[68px]" />
    </>
  );
}
