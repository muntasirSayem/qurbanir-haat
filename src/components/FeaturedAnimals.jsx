import animals from "@/data/animals.json";
import AnimalCard from "@/components/AnimalCard";
import Link from "next/link";

const FeaturedAnimals = () => {
  const featuredAnimals = animals.slice(0, 4);

  return (
    <section className="py-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-[#bd9850]">
              OUR COLLECTION
            </p>
            <h2 className="text-3xl font-bold text-[#123826] md:text-4xl">
              Featured Animals
            </h2>
            <p className="mt-3 text-gray-500">
              Explore our handpicked healthy Qurbani animals.
            </p>
          </div>

          <Link
            href="/all-animals"
            className="hidden rounded-lg bg-[#205b42] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123826] sm:block"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/all-animals"
            className="inline-block rounded-lg bg-[#205b42] px-6 py-3 text-sm font-semibold text-white"
          >
            View All Animals
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAnimals;
