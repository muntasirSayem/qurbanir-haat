const TopBreeds = () => {
  return (
    <div>
      <div className="mx-auto max-w-6xl">
        <div>
          <h2 className="text-2xl font-bold text-[#123826]">Popular breeds</h2>
          <p className="mt-1 text-sm text-gray-500">
            From local favourites to premium breeds — learn what makes each one
            special.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6">
            <h3 className="text-lg font-bold text-[#234638]">Deshi</h3>
            <p className="mt-1 text-sm text-gray-500">Hardy and well adapted</p>
          </div>

          <div className="rounded-2xl bg-white p-6">
            <h3 className="text-lg font-bold text-[#234638]">Sahiwal</h3>
            <p className="mt-1 text-sm text-gray-500">
              Known for its strong build
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6">
            <h3 className="text-lg font-bold text-[#234638]">Black Bengal</h3>
            <p className="mt-1 text-sm text-gray-500">
              A popular local goat breed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBreeds;
