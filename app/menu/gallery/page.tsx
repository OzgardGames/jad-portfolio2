import type { Metadata } from "next";
import GalleryScreen from "@/components/screens/GalleryScreen";
import RouteFade from "@/components/RouteFade";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual breakdowns, renders and experiments by Jad Boukentar.",
};

export default function GalleryPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#efefec] text-[#18251f]">
      <RouteFade>
        <GalleryScreen />
      </RouteFade>
    </main>
  );
}