const QurbaniTips = () => {
  return (
    <div>
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#eaf1df] p-8 md:p-10 my-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#b69a51]">
          A LITTLE GUIDANCE
        </p>

        <h2 className="mt-3 text-2xl font-bold text-[#123826]">
          Make your Qurbani decision with care
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#205b42] font-bold text-white">
              01
            </div>
            <div>
              <h3 className="font-bold text-[#123826]">Check health</h3>
              <p className="mt-1 text-sm text-gray-500">
                Look for alertness, clear eyes and steady movement.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#205b42] font-bold text-white">
              02
            </div>
            <div>
              <h3 className="font-bold text-[#123826]">Know the age</h3>
              <p className="mt-1 text-sm text-gray-500">
                Confirm the animal meets the required age.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#205b42] font-bold text-white">
              03
            </div>
            <div>
              <h3 className="font-bold text-[#123826]">Ask questions</h3>
              <p className="mt-1 text-sm text-gray-500">
                Understand weight, breed and farm location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QurbaniTips;
