import type { Metadata } from "next";
import AboutScreen from "@/components/screens/AboutScreen";
import RouteFade from "@/components/RouteFade";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, contact details and resume for Jad Boukentar, technical artist and gameplay programmer.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#efefec] text-[#18251f]">
      <RouteFade>
        <AboutScreen />
      </RouteFade>
    </main>
  );
}