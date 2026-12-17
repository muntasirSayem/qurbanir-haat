import FeaturedAnimals from "@/components/FeaturedAnimals";
import Hero from "@/components/Hero";
import QurbaniTips from "@/components/QurbaniTips";
import TopBreeds from "@/components/TopBreeds";

export default function Home() {
  return (
    <>
      <div className="py-8 px-2 xl:px-0">
        <Hero />
        <FeaturedAnimals/>
        <QurbaniTips />
        <TopBreeds />
      </div>
    </>
  );
}
