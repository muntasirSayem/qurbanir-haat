"use client";

import { authClient } from "@/lib/auth-client";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { toast } from "react-toastify";

const LoginPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    console.log("User Data:", userData);

    const { data, error } = await authClient.signIn.email({
      email: userData.email,
      password: userData.password,
      callbackURL: "/",
    });

    if (error) {
      console.log("Login Error:", error);
      toast.error(error.message || "Registration failed!");
      return;
    }

    console.log("Login Success:", data);

    toast.success("Login successful!");
    // redirect("/auth/login");
  };

  return (
    <div>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[5fr_7fr]">
        {/* Left Section */}
        <div className="flex flex-col justify-center bg-[#123826] px-10 py-16 text-white md:px-[12%]">
          <div className="max-w-md">
            <h2 className="text-4xl leading-tight font-bold">
              Your Qurbani,
              <br />
              made simpler.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-300">
              Find trusted livestock, compare details and book with confidence.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center justify-between bg-[#f8f5e9] px-6 py-12 sm:px-12 md:px-16 lg:px-20">
          <div className="flex w-full flex-1 items-center justify-center">
            <div className="w-full max-w-[500px]">
              <div className="mb-14">
                <h2 className="text-3xl font-bold text-[#123826]">
                  Please Login
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Log in to continue your Qurbani journey.
                </p>
              </div>

              <Form onSubmit={onSubmit} className="space-y-6">
                {/* Email */}
                <TextField
                  isRequired
                  validate={(value) => {
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                      return "Please enter a valid email address.";
                    }
                    return null;
                  }}
                >
                  <Label className="mb-2 block text-sm font-semibold text-gray-800">
                    Email address
                  </Label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#205b42]"
                  />
                  <FieldError />
                </TextField>

                {/* Password */}
                <TextField
                  isRequired
                  validate={(value) => {
                    if (value.length < 8) {
                      return "Password must be at least 8 characters.";
                    }
                    return null;
                  }}
                >
                  <Label className="mb-2 block text-sm font-semibold text-gray-800">
                    Password
                  </Label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    minLength={8}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#205b42]"
                  />
                  <FieldError />
                </TextField>

                {/* Login Button */}
                <Button
                  type="submit"
                  className="w-full rounded-xl bg-[#205b42] py-4 text-sm font-semibold text-white transition hover:bg-[#123826]"
                >
                  Login
                </Button>
              </Form>

              {/* Divider */}
              <div className="my-6 text-center text-xs text-gray-500">
                OR CONTINUE WITH
              </div>

              {/* Google Button */}
              <Button
                type="button"
                onPress={async () => {
                  const { error } = await authClient.signIn.social({
                    provider: "google",
                    callbackURL: "/",
                  });

                  if (error) {
                    toast.error(error.message || "Google login failed!");
                    return;
                  }

                  toast.success("Google login successful.");
                }}
                className="w-full rounded-xl border border-gray-200 bg-white py-4 text-sm font-semibold text-[#123826] transition hover:bg-gray-50"
              >
                Continue with Google
              </Button>

              {/* Register Link */}
              <p className="mt-8 text-center text-sm text-gray-500">
                Do not have an account?{" "}
                <Link
                  href="/auth/register"
                  className="font-semibold text-[#123826] hover:underline"
                >
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
