// src/data/projects/index.ts

import type {
  Category,
  Project,
  ProjectCategory,
  ProjectData,
  ProjectSection,
} from "./types";

import { crownsOfAnchors } from "./crownsOfAnchors";
import { whiskeyBusiness } from "./whiskeyBusiness";
import { whispers } from "./whispers";
import { tiesOfKin } from "./tiesOfKin";

export type {
  Category,
  Project,
  ProjectCategory,
  ProjectSection,
  ProjectSectionBreakdown,
  BreakdownStep,
} from "./types";

export const projectFilters: ProjectCategory[] = [
  "All",
  "Technical Art",
  "Gameplay",
  "Shaders",
  "Rigging",
  "Animation",
  "Level Design",
  "Tools",
];

/** "Level Design" -> "level-design". Used in ?category= URLs. */
export function categorySlug(category: ProjectCategory): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

/** "level-design" -> "Level Design". Unknown or missing slugs fall back to "All". */
export function categoryFromSlug(slug: string | null | undefined): ProjectCategory {
  if (!slug) return "All";
  return projectFilters.find((c) => categorySlug(c) === slug) ?? "All";
}

/**
 * A project is tagged with a category only if at least one of its sections
 * demonstrates it. Order follows projectFilters so chips render consistently.
 */
function withDerivedCategories(data: ProjectData): Project {
  const tagged = new Set<Category>(data.sections.flatMap((s) => s.categories));
  const categories = projectFilters.filter(
    (c): c is Category => c !== "All" && tagged.has(c)
  );
  return { ...data, categories };
}

export const projects: Project[] = [
  crownsOfAnchors,
  whiskeyBusiness,
  whispers,
  tiesOfKin,
].map(withDerivedCategories);

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

/** Sections of a project that demonstrate a category ("All" returns every section). */
export function sectionsForCategory(
  project: Project,
  category: ProjectCategory
): ProjectSection[] {
  if (category === "All") return project.sections;
  return project.sections.filter((s) => s.categories.includes(category));
}
