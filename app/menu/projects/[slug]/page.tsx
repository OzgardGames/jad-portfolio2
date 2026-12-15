import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailScreen from "@/components/screens/ProjectDetailScreen";
import RouteFade from "@/components/RouteFade";
import { getProject, projects } from "@/data/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} · ${project.role}`;
  // Note: #section anchors never reach the server, so every section link
  // shares this project-level preview.
  const description = `${project.description} ${project.engine}, ${project.team.toLowerCase()}, ${project.duration.toLowerCase()}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: project.image, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#efefec] text-[#18251f]">
      <RouteFade>
        <ProjectDetailScreen projectId={project.id} />
      </RouteFade>
    </main>
  );
}
