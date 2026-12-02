import { connection } from "next/server";
import { getProjects } from "../../lib/notion";
import HomeClient from "../HomeClient";

export const metadata = {
  title: "Personal Works — RYO",
  description: "Independent and personal work by Ryo, Visual Designer.",
};

export default async function PersonalPage() {
  await connection();
  const projects = await getProjects();

  return <HomeClient portfolioType="Personal" projects={projects} />;
}
