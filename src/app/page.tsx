"use client";

import dynamic from "next/dynamic";
import TopBar from "@/components/ui/TopBar";
import DesktopNav from "@/components/ui/DesktopNav";
import MobileNav from "@/components/ui/MobileNav";
import Portal from "@/components/sections/Portal";
import Manifesto from "@/components/sections/Manifesto";
import Numbers from "@/components/sections/Numbers";
import Speakers from "@/components/sections/Speakers";
import Program from "@/components/sections/Program";
import Experience from "@/components/sections/Experience";
import Sponsors from "@/components/sections/Sponsors";
import CTAFooter from "@/components/sections/CTAFooter";

const StarfieldWrapper = dynamic(
  () => import("@/components/three/StarfieldWrapper"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <StarfieldWrapper />
      <TopBar />
      <DesktopNav />
      <MobileNav />

      <main>
        <Portal />
        <Manifesto />
        <Numbers />
        <Speakers />
        <Program />
        <Experience />
        <Sponsors />
        <CTAFooter />
      </main>
    </>
  );
}
