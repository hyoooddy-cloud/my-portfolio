import Link from "next/link";

export const metadata = {
  title: "RYO — Visual Designer",
  description: "Select personal or professional works by RYO, Visual Designer.",
};

export default function Page() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#f5f5f7] text-neutral-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.98),rgba(245,245,247,0.94)_48%,rgba(245,245,247,1)_76%)]" />

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-6 md:px-10">
        <header className="relative left-1/2 w-screen -translate-x-1/2 border-b border-neutral-200 bg-white text-neutral-950">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10 md:py-7">
            <p className="text-sm font-bold uppercase tracking-[0.18em]">Ryo</p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
              Visual Designer
            </p>
          </div>
        </header>

        <section className="pb-10 pt-12 text-center md:pb-14 md:pt-16">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
            RYO Portfolio
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
            Two sides,
            <br />
            one designer.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-600 md:text-base">
            개인의 취향에서 출발한 작업과 실무에서 완성한 경험을
            한 곳에 담았습니다.
          </p>
        </section>

        <section className="intro-split grid flex-1 gap-4 pb-8 md:gap-5 md:pb-10">
          <Link
            href="/personal"
            className="intro-panel intro-personal group relative flex min-h-[280px] overflow-hidden rounded-[32px] border border-neutral-200 bg-white/90 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_48px_rgba(0,0,0,0.07)] md:min-h-[360px] md:p-9 lg:p-11"
          >
            <div className="absolute -right-14 -top-14 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#ece5df_50%,#d5c8bd)] opacity-65 transition-[transform,opacity] duration-300 group-hover:scale-105 group-hover:opacity-90 md:h-96 md:w-96" />
            <div className="relative z-10 flex w-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="rounded-full border border-neutral-200 bg-white/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                  01 · Independent
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/75 text-sm transition group-hover:border-neutral-400 group-hover:bg-white">↗</span>
              </div>
              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Independent &amp; Personal Works
                </p>
                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
                  Personal
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-600">
                  취향과 호기심에서 출발한 비주얼, 브랜딩, 웹 그리고 실험적인 작업.
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/professional"
            className="intro-panel intro-professional group relative flex min-h-[280px] overflow-hidden rounded-[32px] border border-neutral-200 bg-white/90 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_48px_rgba(0,0,0,0.07)] md:min-h-[360px] md:p-9 lg:p-11"
          >
            <div className="absolute -right-14 -top-14 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#e5e6e8_50%,#c7c9cd)] opacity-70 transition-[transform,opacity] duration-300 group-hover:scale-105 group-hover:opacity-95 md:h-96 md:w-96" />
            <div className="relative z-10 flex w-full flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="rounded-full border border-neutral-200 bg-white/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                  02 · Experience
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/75 text-sm transition group-hover:border-neutral-400 group-hover:bg-white">↗</span>
              </div>
              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Selected Professional Works · 2021—2026
                </p>
                <h2 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
                  Professional
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-600">
                  캠페인, 앱 프로모션, 브랜드 콘텐츠를 중심으로 한 실무 프로젝트.
                </p>
              </div>
            </div>
          </Link>
        </section>

        <footer className="flex items-center justify-between border-t border-black/5 py-5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500">
          <span>Select a portfolio</span>
          <span>© 2026 Ryo</span>
        </footer>
      </div>
    </main>
  );
}
