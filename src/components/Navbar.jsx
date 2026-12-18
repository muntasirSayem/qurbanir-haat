"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
// import Image from "next/image";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data, isPending } = authClient.useSession();

  if (isPending) {
    return <p className="text-center">Loading...</p>;
  }

  const user = data?.user;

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
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link href="/profile">
                <Image
                  src={user.image || "/default-avatar.png"}
                  alt="Profile"
                  className="h-10 w-10 cursor-pointer rounded-full object-cover"
                  width={40}
                  height={40}
                  unoptimized
                />
              </Link>
              <Button
                onPress={async () => await authClient.signOut()}
                className="bg-[#123826] text-white"
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button className="bg-[#123826] text-white">
                <Link href="/auth/login">Log in</Link>
              </Button>

              <Button variant="secondary">
                <Link href="/auth/register">Register</Link>
              </Button>
            </>
          )}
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
            {user ? (
              <>
                <div className="flex items-center justify-center gap-3">
                  <Link href="/profile" className="flex justify-center">
                    <Image
                      src={user.image || "/default-avatar.png"}
                      alt="Profile"
                      className="h-10 w-10 cursor-pointer rounded-full object-cover"
                      width={40}
                      height={40}
                      unoptimized
                    />
                  </Link>
                </div>

                <Button
                  onPress={async () => await authClient.signOut()}
                  className="w-full bg-[#123826] text-white"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button className="w-full bg-[#123826] text-white">
                  <Link href="/auth/login">Log in</Link>
                </Button>

                <Button variant="secondary" className="w-full">
                  <Link href="/auth/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
