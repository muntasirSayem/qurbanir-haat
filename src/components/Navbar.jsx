"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = (
    <>
      <li>
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className={`rounded-full px-3 py-2 transition-colors ${
            pathname === "/"
              ? "bg-[#123826] text-white"
              : "hover:bg-gray-100 hover:text-[#123826]"
          }`}
        >
          Home
        </Link>
      </li>

      <li>
        <Link
          href="/all-animals"
          onClick={() => setIsMenuOpen(false)}
          className={`rounded-full px-3 py-2 transition-colors ${
            pathname.startsWith("/all-animals")
              ? "bg-[#123826] text-white"
              : "hover:bg-gray-100 hover:text-[#123826]"
          }`}
        >
          All Animals
        </Link>
      </li>
    </>
  );

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/">
          <p className="text-2xl font-bold text-[#123826] sm:text-3xl">
            Qurbanir Haat
          </p>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-4 font-medium md:flex">
          {links}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden gap-2 md:flex">
          <Button className="w-full bg-[#123826] text-white">
            <Link href="/auth/login">Log in</Link>
          </Button>

          <Button variant="secondary" className="w-full">
            <Link href="/auth/register">Register</Link>
          </Button>
        </div>

        {/* Hamburger Button */}
        <Button
          isIconOnly
          variant="light"
          className="md:hidden"
          onPress={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <span className="text-2xl">✕</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </Button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 px-6 py-4 md:hidden">
          <ul className="flex flex-row items-center justify-center gap-4">
            {links}
          </ul>

          <div className="mt-4 flex flex-col gap-2">
            <Button className="w-full bg-[#123826] text-white">
              <Link href="/auth/login">Log in</Link>
            </Button>

            <Button variant="secondary" className="w-full">
              <Link href="/auth/register">Register</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
