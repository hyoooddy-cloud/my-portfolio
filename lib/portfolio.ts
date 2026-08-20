export type PortfolioType = "Personal" | "Professional";

export type PortfolioProject = {
  portfolio?: string;
};

export function getPortfolioType(project: PortfolioProject): PortfolioType {
  return project.portfolio?.trim().toLowerCase() === "personal"
    ? "Personal"
    : "Professional";
}

export function filterPersonalProjects<T extends PortfolioProject>(
  projects: T[]
) {
  return projects.filter((project) => getPortfolioType(project) === "Personal");
}

export function filterProfessionalProjects<T extends PortfolioProject>(
  projects: T[]
) {
  return projects.filter(
    (project) => getPortfolioType(project) === "Professional"
  );
}
