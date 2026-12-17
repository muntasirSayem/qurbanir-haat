"use client";

import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  return (
    <div>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg ">
        <header className="flex flex-col sm:flex-row min-h-16 items-center justify-between px-6 py-4 gap-2">
          <div className="flex items-center gap-3">
            <Link href="/">
              <p className="font-bold text-2xl sm:text-3xl text-[#123826]">
                Qurbanir Haat
              </p>
            </Link>
          </div>
          <ul className="flex items-center gap-4 font-medium">
            <li>
              <Link
                className={`px-3 py-2 rounded-full ${
                  pathname === "/"
                    ? "bg-[#123826] text-white"
                    : "hover:underline"
                }`}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`px-3 py-2 rounded-full ${
                  pathname.startsWith("/all-animals")
                    ? "bg-[#123826] text-white"
                    : "hover:underline"
                }`}
                href="/all-animals"
              >
                All Animals
              </Link>
            </li>
          </ul>
          <div className="flex flex-row gap-2">
            <Button variant="secondary">Sign in</Button>
            <Button variant="primary" className="bg-[#123826]">
              Register
            </Button>
          </div>
        </header>
      </nav>
    </div>
  );
};

export default Navbar;
