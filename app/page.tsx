import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "RYO — Graphic · Web · Branding",
  description: "RYO visual designer portfolio.",
};

export default function Page() {
  return (
    <main className="hero-grid flex min-h-[calc(100dvh-72px)] flex-col overflow-hidden">
      <section className="site-shell flex flex-1 flex-col py-8 md:py-12">
        <div className="flex justify-between pixel-label text-[#d8b6d8]">
          <div>
            <p>▶ Ryo / 료</p>
            <p className="mt-2">▶ Visual Designer</p>
          </div>
          <p className="hidden text-right md:block">
            Seoul, KR
            <br />
            2026 Portfolio
          </p>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-12">
          <span className="hero-star absolute left-[8%] top-[20%] text-3xl text-[#d8b6d8]">✦</span>
          <span className="hero-orbit absolute right-[10%] top-[17%] flex h-16 w-16 items-center justify-center rounded-full border border-[#d8b6d8]/50 text-xl">♡</span>
          <span className="hero-star absolute bottom-[14%] right-[18%] text-2xl text-[#d8b6d8]">☆</span>

          <div className="w-full text-center">
            <p className="mb-4 font-ui text-[10px] text-[#d8b6d8]">
              Graphic / Web / Branding
            </p>
            <Image
              src="/ryo-logo.png"
              alt="Ryo"
              width={3000}
              height={2014}
              priority
              className="hero-wordmark mx-auto h-auto w-[min(82vw,720px)]"
            />

            <div className="mx-auto mt-8 grid max-w-[620px] gap-3 sm:grid-cols-2 md:mt-10">
              <Link
                href="/personal"
                className="flex min-h-16 items-center justify-between border border-[#d8b6d8] px-5 font-ui text-sm text-[#d8b6d8] transition hover:bg-[#d8b6d8] hover:text-[#181c1b]"
              >
                <span>01 Personal</span>
                <span>↗</span>
              </Link>
              <Link
                href="/professional"
                className="flex min-h-16 items-center justify-between border border-[#d8b6d8] px-5 font-ui text-sm text-[#d8b6d8] transition hover:bg-[#d8b6d8] hover:text-[#181c1b]"
              >
                <span>02 Professional</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-6 pixel-label">
          <div>
            <p className="text-[#d8b6d8]">▶ Available</p>
            <p className="mt-2">For projects</p>
          </div>
          <a href="mailto:design.ryo2@gmail.com" className="text-[#d8b6d8] hover:underline">
            Open for work ↗
          </a>
        </div>
      </section>
    </main>
  );
}
