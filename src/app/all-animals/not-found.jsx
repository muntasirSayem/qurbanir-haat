import Link from "next/link";
import React from "react";

const AnimalNotFound = () => {
  return (
    <div className="my-8">
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
        <div className="flex h-64 w-64 items-center justify-center rounded-full bg-[#e8f0dc]">
          <span className="text-7xl font-bold text-[#123826]">!</span>
        </div>

        <h2 className="mt-12 text-3xl font-bold text-[#123826]">
          Could not find any animal
        </h2>

        <Link
          href="/all-animals"
          className="mt-10 rounded-lg bg-[#205b42] px-14 py-4 text-sm font-semibold text-white transition hover:bg-[#123826]"
        >
          Browse Animals
        </Link>
      </div>
    </div>
  );
};

export default AnimalNotFound;
