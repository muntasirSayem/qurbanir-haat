import Link from "next/link";

const Footer = () => {
  return (
    <div className=" bg-[#123826] px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-3">
            <h3 className="font-bold text-4xl text-white">Qurbanir Haat</h3>
          </Link>
          <p className="text-sm text-gray-400 leading-6">
            A thoughtful, trusted way to find your Qurbani animal. Explore a
            wide selection of healthy, well-raised cows and goats from trusted
            sellers across Bangladesh. Compare prices, breeds, weights, and
            locations to find the right animal for your needs. Make your Qurbani
            journey easier, safer, and more convenient with QurbaniHat.
          </p>
        </div>
        <div>
          <h5 className="font-semibold text-lg text-white">Contact info</h5>
          <p className="text-sm text-gray-400 leading-6">
            hello@qurbanihat.com
            <br />
            +880 1700-000000
            <br />
            Dhaka, Bangladesh
          </p>
        </div>
        <div>
          <h5 className="font-semibold text-lg text-white">Social</h5>
          <ul className="text-sm text-gray-400 leading-6">
            <li>
              <Link
                href="https://www.facebook.com/"
                target="_blank"
                className="hover:underline"
              >
                Facebook
              </Link>
            </li>

            <li>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                className="hover:underline"
              >
                Instagram
              </Link>
            </li>

            <li>
              <Link
                href="https://www.youtube.com/"
                target="_blank"
                className="hover:underline"
              >
                YouTube
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
