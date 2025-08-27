import { StaticCards } from "@/components/AnimatedCards";
import BannerPage from "@/components/bannerLadingPage";
import LatestNewCard from "@/components/LatestNewCard";
import SportsInterface from "@/components/SportsInterface";

export default function Layout() {
  return (
    <section>
      <BannerPage />
      <SportsInterface />
      <StaticCards />
      <LatestNewCard />
    </section>
  );
}
