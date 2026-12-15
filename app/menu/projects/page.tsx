import { Suspense } from "react";
import type { Metadata } from "next";
import ProjectsHandScreen from "@/components/screens/ProjectsHandScreen";
import RouteFade from "@/components/RouteFade";
import { categoryFromSlug } from "@/data/projects";

type Props = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { category } = await searchParams;
  const filter = categoryFromSlug(Array.isArray(category) ? category[0] : category);

  if (filter === "All") {
    return {
      title: "Projects",
      description:
        "Technical art, shaders, rigging, gameplay systems and level design case studies in Unreal Engine 5 and Unity.",
    };
  }

  return {
    title: `${filter} projects`,
    description: `Projects and breakdowns showing ${filter.toLowerCase()} work by Jad Boukentar.`,
  };
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#efefec] text-[#18251f]">
      <RouteFade>
        {/* useSearchParams (category filter) needs a Suspense boundary */}
        <Suspense fallback={null}>
          <ProjectsHandScreen />
        </Suspense>
      </RouteFade>
    </main>
  );
}
