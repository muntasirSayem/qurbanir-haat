import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="py-8">
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
        <div className="flex h-64 w-64 items-center justify-center rounded-full bg-[#e8f0dc]">
          <h1 className="text-7xl font-bold text-[#123826]">404</h1>
        </div>

        <h2 className="mt-12 text-3xl font-bold text-[#123826]">
          We could not find that page
        </h2>

        <Link
          href="/"
          className="mt-10 rounded-lg bg-[#205b42] px-14 py-4 text-sm font-semibold text-white transition hover:bg-[#123826]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
