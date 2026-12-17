import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="max-w-6xl mx-auto bg-[#123826] mb-8 rounded-2xl">
      <div className="flex flex-col md:flex-row justify-between px-4 md:px-8">
        <div className="py-4 md:py-8 space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-8 sm:leading-16">
            Find your Qurbani.
            <br />
            With confidence.
          </h1>
          <p className="text-gray-400">
            Explore healthy, carefully selected cows and goats
            <br />
            from trusted farms across Bangladesh.
          </p>
          <Link href="/all-animals">
            <Button className="bg-[#00ff88] text-[#123826] font-semibold">
              Browse Animals
            </Button>
          </Link>
        </div>
        <div className="py-4 md:py-8">
          <Image
            className="rounded-2xl"
            src="/cows/1.jpg"
            alt="Deshi Cow"
            width={500}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
