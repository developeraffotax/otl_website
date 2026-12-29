import Hero from "@/component/aboutUs/hero/Hero";
import VisionMission from "@/component/aboutUs/visionMission/VisionMission";
import Info from "@/component/home/information/Info";
import OurTeam from "@/component/aboutUs/ourTeam/OurTeam";
import Partnership from "@/component/aboutUs/partnership/Partnership";

export default function AboutPage() {
  return (
    <>
      <Hero />
      <VisionMission />
      <Partnership />
      <OurTeam />
      <Info />
    </>
  );
}
