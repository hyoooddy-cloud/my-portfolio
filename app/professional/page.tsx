import { connection } from "next/server";
import { getProjects } from "../../lib/notion";
import HomeClient from "../HomeClient";

export const metadata = {
  title: "Professional Works — RYO",
  description: "Selected professional work by Ryo, Visual Designer.",
};

export default async function ProfessionalPage() {
  await connection();
  const projects = await getProjects();

  return <HomeClient portfolioType="Professional" projects={projects} />;
}
