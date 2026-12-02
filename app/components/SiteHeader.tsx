"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { href: "/personal", index: "01", label: "Personal" },
  { href: "/professional", index: "02", label: "Professional" },
  { href: "/about", index: "03", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return <>
    <header className="fixed inset-x-0 top-0 z-50 border-b hairline bg-[#181c1b]/95 backdrop-blur-md">
      <div className="site-shell flex h-[72px] items-center justify-between">
        <Link href="/" className="flex h-[52px] w-[78px] items-center" onClick={() => setOpen(false)} aria-label="Ryo home"><Image src="/ryo-logo.png" alt="" width={3000} height={2014} className="h-auto w-full" sizes="78px" loading="eager" /></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={`px-4 py-2 font-ui text-[10px] transition ${active(item.href) ? "bg-[#d8b6d8] text-[#181c1b]" : "text-[#f1eef3] hover:text-[#d8b6d8]"}`}>{item.index} {item.label}</Link>)}
        </nav>
        <a href="mailto:design.ryo2@gmail.com" className="hidden font-ui text-[10px] text-[#d8b6d8] md:block">Open for work ↗</a>
        <button type="button" onClick={() => setOpen((current) => !current)} className="relative z-[60] min-h-11 cursor-pointer border border-[#d8b6d8] px-4 py-2 font-ui text-[10px] text-[#d8b6d8] md:hidden" aria-expanded={open} aria-controls="mobile-navigation">Menu {open ? "−" : "+"}</button>
      </div>
    </header>
    <div className="h-[72px]" />
    {open && <div id="mobile-navigation" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-[#181c1b] px-5 py-12 md:hidden">
      <p className="pixel-label text-[#d8b6d8]">Navigation / Ryo</p>
      <nav className="mt-10 flex flex-col" aria-label="Mobile navigation">
        {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-t hairline py-6 font-ui text-2xl text-[#f1eef3] last:border-b">▶ {item.index} {item.label}</Link>)}
      </nav>
      <div className="mt-12 flex gap-5 font-ui text-xs text-[#d8b6d8]"><a href="mailto:design.ryo2@gmail.com">Email ↗</a><span>Available for projects</span></div>
    </div>}
  </>;
}
