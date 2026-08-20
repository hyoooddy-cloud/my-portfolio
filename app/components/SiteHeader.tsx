"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/personal", label: "Personal" },
  { href: "/professional", label: "Professional" },
  { href: "/about", label: "About" },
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

          <nav className="flex items-center gap-0.5 sm:gap-2" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-2.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
                    active
                      ? "text-neutral-950"
                      : "text-neutral-500 hover:text-neutral-950"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-2.5 bottom-0 h-px bg-black transition-transform sm:inset-x-4 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}

          </nav>
        </div>
      </header>
      <div className="h-[68px]" />
    </>
  );
}
