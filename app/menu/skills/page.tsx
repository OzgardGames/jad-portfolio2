import type { Metadata } from "next";
import SkillsScreen from "@/components/screens/SkillsScreen";
import RouteFade from "@/components/RouteFade";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Shaders, materials, rigging, tools, Blueprints and C# skills across Unreal Engine 5, Unity and Blender.",
};

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#efefec] text-[#18251f]">
      <RouteFade>
        <SkillsScreen />
      </RouteFade>
    </main>
  );
}