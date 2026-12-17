import Image from "next/image";
import Link from "next/link";

const AnimalCard = ({ animal }) => {
  return (
    <div>
      <div
        key={animal.id}
        className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
      >
        <Image
          src={animal.image}
          alt={animal.name}
          width={500}
          height={300}
          className="h-40 w-full object-cover"
        />

        <div className="bg-[#123826] px-4 py-2 text-sm text-white">
          {animal.location}
        </div>

        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-800">{animal.name}</h2>

          <p className="mt-1 text-sm text-gray-500">
            {animal.breed} • Well cared
          </p>

          <h3 className="mt-3 text-xl font-bold text-[#286348]">
            ৳ {animal.price.toLocaleString("en-IN")}
          </h3>

          <div className="mt-1 flex justify-between text-sm text-gray-500">
            <span>{animal.weight} kg</span>
            <span>{animal.location}</span>
          </div>

          <Link
            href={`/all-animals/${animal.id}`}
            className="mt-3 block rounded-lg bg-[#205b42] py-2 text-center font-semibold text-white hover:bg-[#123826]"
          >
            View details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;
