import Hero from "@/components/home/Hero";
import HomeCategory from "@/components/home/HomeCategory";
import HowWeWork from "@/components/home/HowWeWork";
import ExportSupport from "@/components/home/ExportSupport";
import TrustStrip from "@/components/home/TrustStrip";
import FollowUs from "@/components/home/FollowUs";

export default function Home() {
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <Hero />
      <HomeCategory />
      <HowWeWork />
      <ExportSupport />
      <TrustStrip />
      <FollowUs />
    </div>
  );
}
