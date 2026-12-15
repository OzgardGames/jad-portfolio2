// src/data/projects/types.ts
export type ProjectCategory =
  | "All"
  | "Technical Art"
  | "Gameplay"
  | "Shaders"
  | "Rigging"
  | "Animation"
  | "Level Design"
  | "Tools";

/** A real tag. "All" is only a filter option, never a tag. */
export type Category = Exclude<ProjectCategory, "All">;

export type BreakdownStep = {
  image?: string;
  video?: string;
  caption: string;
  label?: string;
};

export type ProjectSectionBreakdown = {
  video?: string;
  notes: string[];
  steps: BreakdownStep[];
};

export type ProjectSection = {
  /** Also the URL anchor: /menu/projects/<project>#<id> */
  id: string;
  title: string;
  text: string;
  /** What this section actually demonstrates. Project tags are derived from these. */
  categories: Category[];
  image?: string;
  breakdownStyle?: "technical" | "visual";
  breakdown: ProjectSectionBreakdown;
};

export type Project = {
  id: string;
  title: string;
  year: string;
  engine: string;
  role: string;
  description: string;
  longDescription: string;
  /** Derived: union of section categories (see data/projects/index.ts). */
  categories: Category[];
  image: string;
  accent: string;
  infoBg: string;
  duration: string;
  team: string;
  responsibilities: string[];
  toolsUsed: string[];
  sections: ProjectSection[];
  myRole?: string;
  breakdownStyle?: "technical" | "visual";
};

/** Shape of the per-project data files. Project categories are not hand-written. */
export type ProjectData = Omit<Project, "categories">;
