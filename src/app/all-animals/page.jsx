"use client";

import { useState } from "react";
import AnimalCard from "@/components/AnimalCard";
import animals from "../../data/animals.json";

const AllAnimalsPage = () => {
  const [sortOrder, setSortOrder] = useState("all");

  const sortedAnimals = [...animals].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return a.id - b.id;
  });

  return (
    <div className="my-8 px-6">
      <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between">
        <h1 className="text-3xl font-bold text-[#123826]">All Animals</h1>

        {/* Sorting */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="rounded-lg border bg-white p-2 text-gray-800"
        >
          <option value="all">All</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      {/* all-animals */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {sortedAnimals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  );
};

export default AllAnimalsPage;
