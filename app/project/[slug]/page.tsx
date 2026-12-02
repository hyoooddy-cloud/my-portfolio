import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "../../../lib/notion";
import { getPortfolioType } from "../../../lib/portfolio";

type PageProps={params:Promise<{slug:string}>};
export async function generateMetadata({params}:PageProps):Promise<Metadata>{const {slug}=await params; const p=await getProjectBySlug(slug); return p?{title:`${p.title} — RYO`,description:p.overview||p.concept}:{title:"Project Not Found"};}

export default async function ProjectDetailPage({params}:PageProps){
  const {slug}=await params; const project=await getProjectBySlug(slug); if(!project) notFound();
  const points=[project.point1,project.point2,project.point3].filter(Boolean);
  const portfolio=getPortfolioType(project); const back=portfolio==="Personal"?"/personal":"/professional";
  return <main>
    <section className="border-b hairline py-12 md:py-20"><div className="site-shell">
      <Link href={back} className="pixel-label text-[#d8b6d8]">← Back to work</Link>
      <div className="mt-12 grid gap-12 md:grid-cols-[1.25fr_.75fr] md:items-end"><div><p className="pixel-label text-[#d8b6d8]">▶ Project / {project.slug}</p><h1 className="project-title mt-6 text-[clamp(2.25rem,6.5vw,6rem)] leading-[1.15] font-semibold tracking-[-.025em] break-keep uppercase [overflow-wrap:anywhere]">{project.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-[#b8b4b1]">{project.overview||project.concept||"Project details coming soon."}</p></div><dl className="border-t hairline pixel-label">{[["Role",project.role],["Category",project.category],["Type",project.type],["Year",project.year]].map(([label,value])=><div key={label} className="grid grid-cols-2 border-b hairline py-4"><dt className="text-[#777]">{label}</dt><dd>{value||"—"}</dd></div>)}{project.linkUrl&&<div className="pt-6"><a href={project.linkUrl} target="_blank" rel="noreferrer" className="project-live-button w-full">링크 바로가기 ↗</a></div>}</dl></div>
    </div></section>
    <section className="bg-[#f1eef3] text-[#181c1b]"><div className="site-shell py-5 md:py-8">{project.thumbnail?<img src={project.thumbnail} alt={project.title} className="w-full object-contain"/>:<div className="flex aspect-video items-center justify-center bg-[#ded9e1] pixel-label">No image</div>}</div></section>
    <section className="bg-[#f1eef3] py-20 text-[#181c1b] md:py-28"><div className="site-shell space-y-24">
      <div className="grid gap-8 border-t border-[#181c1b]/25 pt-7 md:grid-cols-[.7fr_1.3fr]"><div><p className="pixel-label">▶ 01 / Overview</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.05em]">ABOUT THE<br/>PROJECT</h2></div><p className="max-w-2xl text-base leading-8 text-[#565351] md:text-lg">{project.overview||"내용 준비 중입니다."}</p></div>
      <div className="grid gap-8 border-t border-[#181c1b]/25 pt-7 md:grid-cols-[.7fr_1.3fr]"><div><p className="pixel-label">▶ 02 / Concept</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.05em]">{project.category||"VISUAL SYSTEM"}</h2></div><div><p className="max-w-2xl text-base leading-8 text-[#565351] md:text-lg">{project.concept||"내용 준비 중입니다."}</p>{points.length>0&&<div className="mt-8 flex flex-wrap gap-2">{points.map((point,i)=><span key={point} className="bg-[#d8b6d8] px-4 py-3 pixel-label">[ POINT {i+1} ] {point}</span>)}</div>}</div></div>
      <div className="border-t border-[#181c1b]/25 pt-7"><p className="pixel-label">▶ 03 / Visual</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.05em] md:text-6xl">PROJECT VISUALS</h2>{project.detailImages.length?<div className="mt-10 grid gap-5">{project.detailImages.map((image,i)=><img key={image} loading="lazy" decoding="async" src={image} alt={`${project.title} detail ${i+1}`} className="w-full object-contain"/>)}</div>:<div className="mt-10 border border-dashed border-[#181c1b]/30 p-16 text-center pixel-label">Visuals coming soon.</div>}</div>
    </div></section>
    <section className="py-16 md:py-24"><div className="site-shell"><p className="pixel-label text-[#d8b6d8]">Project complete.</p><div className="mt-7 flex items-end justify-between border-t hairline pt-8"><div><p className="pixel-label text-[#777]">▶ Return to</p><h2 className="mt-3 text-4xl font-semibold md:text-6xl">WORK ARCHIVE</h2></div><Link href={back} className="lavender-button">View projects ↗</Link></div></div></section>
  </main>;
}
