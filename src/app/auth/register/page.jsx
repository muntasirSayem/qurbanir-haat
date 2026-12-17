"use client";

import { authClient } from "@/lib/auth-client";
import { Button, Form } from "@heroui/react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const userData = Object.fromEntries(formData.entries());

    console.log("User Data:", userData);

    const { data, error } = await authClient.signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: userData.image,
      callbackURL: "/",
    });

    if (error) {
      console.log("Signup Error:", error);
      toast.error(error.message || "Registration failed!");
      return;
    }

    console.log("Signup Success:", data);

    form.reset();
    toast.success("Registration successful!");
    redirect("/")
  };

  return (
    <div>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="flex flex-col bg-[#123826] p-8 text-white md:p-12">
          <div className="mt-16 max-w-md">
            <h2 className="text-4xl font-bold leading-tight">
              A more thoughtful Qurbani starts here.
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Find trusted livestock, compare details and book with confidence.
            </p>
          </div>

          <div></div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center bg-[#f8f5e9] px-6 py-12 sm:px-12">
          <div className="w-full max-w-lg">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-[#123826]">
                Create your account
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Join Qurbanir Haat and find the right animal for your family.
              </p>
            </div>

            <Form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Full name
                </label>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 outline-none focus:border-[#205b42]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Email address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 outline-none focus:border-[#205b42]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Photo URL
                </label>
                <input
                  name="image"
                  type="url"
                  placeholder="Paste your photo link"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 outline-none focus:border-[#205b42]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  placeholder="At least 8 characters"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 outline-none focus:border-[#205b42]"
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-xl bg-[#205b42] py-4 font-semibold text-white transition hover:bg-[#123826]"
              >
                Create account
              </Button>
            </Form>

            <div className="my-6 text-center text-xs text-gray-500">
              OR CONTINUE WITH
            </div>

            <Button
              type=""
              className="w-full rounded-xl border border-gray-200 bg-white py-4 font-semibold text-[#123826] transition hover:bg-gray-50"
            >
              Continue with Google
            </Button>

            <p className="mt-8 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-[#123826] hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
