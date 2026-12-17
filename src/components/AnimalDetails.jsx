import Image from "next/image";

const AnimalDetails = ({ animal }) => {
  return (
    <div>
      <div className="flex flex-1 items-center bg-[#f8f5e9] px-5 py-10">
        <div className=" mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          {/* Animal Image */}
          <div className="w-full overflow-hidden rounded-2xl">
            <Image
              src={animal.image}
              alt={animal.name}
              width={2000}
              height={1200}
              className="h-[450px] w-full rounded-2xl object-cover"
            />
          </div>

          {/* Animal Information */}
          <div className="flex flex-col">
            <p className="text-xs font-bold uppercase tracking-wider text-[#bd9850]">
              {animal.category} <span className="mx-1">•</span> {animal.type}
            </p>

            <h1 className="mt-5 text-3xl font-bold text-[#123826] md:text-4xl">
              {animal.name}
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              {animal.description}
            </p>

            <h2 className="mt-10 border-b border-[#e2ddce] pb-2 text-3xl font-bold text-[#286348]">
              ৳ {animal.price}
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-8">
              <div>
                <p className="text-xs text-gray-500">Breed</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {animal.breed}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Weight</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {animal.weight} kg
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Age</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {animal.age} years
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {animal.location}, Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimalDetails;
