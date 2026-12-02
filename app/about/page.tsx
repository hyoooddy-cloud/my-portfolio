import Link from "next/link";
import Image from "next/image";

const services = [
  ["GRAPHIC","Poster · Banner · SNS · Editorial"],
  ["WEB","Website · Landing Page · UI"],
  ["BRANDING","Logo · Visual Identity · Key Visual"],
];
const tools = ["Photoshop","Illustrator","Adobe XD","VS Code","Notion","ChatGPT","Codex"];

export const metadata = { title:"About RYO — Visual Designer" };

export default function AboutPage() {
  return <main>
    <section className="hero-grid border-b hairline py-14 md:py-24"><div className="site-shell">
      <p className="pixel-label text-[#d8b6d8]">▶ About / Ryo</p>
      <div className="mt-12 grid gap-14 md:grid-cols-[.8fr_1.2fr] md:items-center"><div><Image src="/ryo-logo.png" alt="Ryo" width={3000} height={2014} className="h-auto w-full max-w-[520px]"/><p className="mt-8 font-ui text-sm">RYO<br /><span className="text-[#d8b6d8]">Visual Designer</span></p></div><div className="border-t hairline">{services.map(([name,desc])=><div key={name} className="grid gap-3 border-b hairline py-6 md:grid-cols-[140px_1fr]"><strong className="font-ui text-sm text-[#d8b6d8]">{name}</strong><span className="text-sm text-[#c9c4c1]">█ &nbsp;{desc}</span></div>)}</div></div>
    </div></section>
    <section className="bg-[#f1eef3] py-20 text-[#181c1b] md:py-28"><div className="site-shell grid gap-10 md:grid-cols-[.85fr_1.15fr]"><p className="pixel-label">▶ 01 / Intro</p><div><h1 className="text-5xl font-semibold leading-[.92] tracking-[-.06em] md:text-8xl">I DESIGN THINGS<br />PEOPLE WANT TO<br />LOOK AT.</h1><p className="mt-10 max-w-2xl text-base leading-8 text-[#565351] md:text-lg">브랜드의 메시지가 더 또렷하게 전달되고, 사용자가 더 쉽게 이해하고 오래 기억할 수 있도록 만드는 디자인을 좋아합니다. 감성과 구조가 함께 살아 있는 결과물을 만드는 데 집중합니다.</p></div></div></section>
    <section className="border-t hairline py-20 md:py-28"><div className="site-shell"><p className="pixel-label text-[#d8b6d8]">▶ 02 / Experience</p><div className="mt-10 grid gap-8 border-y hairline py-9 md:grid-cols-[.4fr_1fr_.7fr]"><p className="font-ui text-sm">2021 ─── 2026</p><div><h2 className="text-3xl font-semibold">CHOEAEDOL</h2><p className="mt-2 text-[#d8b6d8]">Marketing Designer</p></div><p className="text-sm leading-7 text-[#aaa6a3]">Marketing Design<br />SNS Contents<br />Campaign · Event Visual</p></div></div></section>
    <section className="border-t hairline py-16 md:py-20" aria-labelledby="certifications-heading">
      <div className="site-shell grid gap-6 md:grid-cols-[.85fr_1.15fr]" lang="en">
        <h2 id="certifications-heading" className="pixel-label text-[#d8b6d8]">▶ 03 / Certifications</h2>
        <div>
          <h3 className="text-2xl font-semibold md:text-3xl">Color Psychology Counselor, Levels 1 and 2</h3>
          <p className="mt-3 text-[#c9c4c1]">Korea Psychology Education Association</p>
          <p className="mt-2 text-sm text-[#aaa6a3]">Private Qualification Registration No. 2022-000417</p>
        </div>
      </div>
    </section>
    <section className="bg-[#d8b6d8] py-20 text-[#181c1b]"><div className="site-shell grid gap-10 md:grid-cols-2"><div><p className="pixel-label">▶ Tools / System</p><h2 className="mt-5 text-5xl font-semibold tracking-[-.05em]">Things I use.</h2></div><div className="flex flex-wrap content-start gap-2">{tools.map(tool=><span key={tool} className="border border-[#181c1b] px-4 py-3 pixel-label">[ {tool} ]</span>)}</div></div></section>
    <section className="py-20 text-center md:py-28"><div className="site-shell"><p className="pixel-label text-[#d8b6d8]">▶ Available for projects</p><h2 className="mt-6 text-5xl font-semibold tracking-[-.06em] md:text-8xl">Let&apos;s make<br />something memorable.</h2><div className="mt-10 flex justify-center gap-3"><a href="mailto:design.ryo2@gmail.com" className="lavender-button">Send email ↗</a><Link href="/professional" className="lavender-button">View work →</Link></div></div></section>
  </main>;
}
