"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  filterPersonalProjects,
  filterProfessionalProjects,
  type PortfolioType,
} from "../lib/portfolio";

type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  type: string;
  thumbnail: string;
  portfolio: string;
};

const copy = {
  Personal: {
    title: "PERSONAL\nPROJECTS",
    description: "Experiments, personal works & things I like.",
  },
  Professional: {
    title: "PROFESSIONAL\nWORK",
    description: "Campaigns, brand contents & commercial experiences.",
  },
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/project/${project.slug}`}
      className="project-link block w-full"
    >
      <div className="project-media">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} />
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center pixel-label">
            No image
          </div>
        )}
        <span className="project-view">View project ↗</span>
      </div>
      <div className="mt-5 flex justify-between gap-5 border-t border-[#181c1b]/30 pt-4">
        <div>
          <p className="pixel-label text-[#181c1b]/50">
            Project / {project.slug.padStart(3, "0")} · {project.category || project.type}
          </p>
          <h2 className="mt-2 text-2xl font-semibold uppercase">
            {project.title}
          </h2>
        </div>
        <p className="shrink-0 pixel-label">{project.year} ↗</p>
      </div>
    </Link>
  );
}

export default function HomeClient({
  portfolioType = "Professional",
}: {
  portfolioType?: PortfolioType;
}) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/api/projects", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => setProjects(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const portfolioProjects = useMemo(
    () =>
      portfolioType === "Personal"
        ? filterPersonalProjects(projects)
        : filterProfessionalProjects(projects),
    [portfolioType, projects]
  );

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(portfolioProjects.map((project) => project.category).filter(Boolean))
      ),
    ],
    [portfolioProjects]
  );

  const visible = useMemo(
    () =>
      category === "All"
        ? portfolioProjects
        : portfolioProjects.filter((project) => project.category === category),
    [category, portfolioProjects]
  );

  return (
    <main>
      <section className="hero-grid border-b hairline py-20 md:py-24">
        <div className="site-shell">
          <p className="pixel-label text-[#d8b6d8]">
            ▶ Work archive / {portfolioType}
          </p>
          <div className="mt-12 grid gap-12 md:mt-10 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-10">
            <h1 className="whitespace-pre-line text-[clamp(52px,9vw,132px)] font-semibold leading-[1.02] tracking-[-.065em] md:tracking-[-.075em]">
              {copy[portfolioType].title}
            </h1>
            <div className="md:pb-2">
              <p className="max-w-sm text-lg leading-7 text-[#b8b4b1]">
                {copy[portfolioType].description}
              </p>
              <p className="mt-8 pixel-label text-[#d8b6d8]">
                {portfolioProjects.length.toString().padStart(2, "0")} Projects
              </p>
            </div>
          </div>

          <div className="mt-14 flex items-center justify-between border-b hairline pb-4 pixel-label">
            <span className="text-[#d8b6d8]">Archive index</span>
            <span className="text-[#777]">Scroll to explore ↓</span>
          </div>
          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`border px-4 py-2 pixel-label transition ${
                    category === item
                      ? "border-[#d8b6d8] bg-[#d8b6d8] text-[#181c1b]"
                      : "border-[#d8b6d8]/45 text-[#d8b6d8] hover:border-[#d8b6d8] hover:bg-[#d8b6d8]/10"
                  }`}
                >
                  [ {item} ]
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#f1eef3] py-16 text-[#181c1b] md:py-24">
        <div className="site-shell">
          {loading ? (
            <div className="grid gap-7 md:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="aspect-[4/3] animate-pulse border border-[#bca7bf] bg-[#ded9e1]"
                />
              ))}
            </div>
          ) : visible.length ? (
            <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 md:gap-y-16">
              {visible.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#181c1b]/40 p-16 text-center pixel-label">
              No projects in this category.
            </div>
          )}
        </div>
      </section>

      <footer className="border-t hairline py-8">
        <div className="site-shell flex justify-between pixel-label">
          <span>Archive complete.</span>
          <Link href="/about" className="text-[#d8b6d8]">
            About Ryo ↗
          </Link>
        </div>
      </footer>
    </main>
  );
}
