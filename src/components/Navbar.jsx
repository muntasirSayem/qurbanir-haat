import { Button } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
  return (
    <div>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <p className="font-bold">Qurbanir Haat</p>
            </Link>
          </div>
          <ul className="flex items-center gap-4">
            <li>
              <Link className="hover:underline" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/all-animals">
                All Animals
              </Link>
            </li>
          </ul>
          <div className="flex flex-row gap-2">
            <Button variant="secondary">Sign in</Button>
            <Button variant="primary">Register</Button>
          </div>
        </header>
      </nav>
    </div>
  );
};

export default Navbar;
