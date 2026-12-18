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
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const userData = Object.fromEntries(formData.entries());

    console.log("User Data:", userData);

    const { error } = await authClient.signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: userData.image,
      callbackURL: "/auth/login",
    });

    if (error) {
      toast.error(error.message || "Registration failed!");
      return;
    }

    form.reset();
    toast.success("Registration successful!");
    redirect("/auth/login");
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
              {/* name  */}
              <TextField
                name="name"
                isRequired
                validate={(value) => {
                  if (value.length < 3) {
                    return "Name must be at least 3 characters.";
                  }
                  return null;
                }}
              >
                <Label className="font-bold text-gray-700">Full name</Label>
                <Input
                  type="text"
                  placeholder="Your name"
                  minLength={3}
                  aria-label="Full name"
                />
                <FieldError />
              </TextField>
              {/* email  */}
              <TextField
                name="email"
                isRequired
                validate={(value) => {
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    return "Please enter a valid email address.";
                  }
                  return null;
                }}
              >
                <Label className="font-bold text-gray-700">Email address</Label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email address"
                />
                <FieldError />
              </TextField>
              {/* image  */}
              <TextField name="image" isRequired>
                <Label className="font-bold text-gray-700">Photo URL</Label>
                <Input
                  type="url"
                  placeholder="Paste your photo link"
                  aria-label="Photo URL"
                />
                <FieldError />
              </TextField>
              {/* password  */}
              <TextField
                name="password"
                isRequired
                validate={(value) => {
                  if (value.length < 8) {
                    return "Password must be at least 8 characters.";
                  }
                  return null;
                }}
              >
                <Label className="font-bold text-gray-700">Password</Label>
                <Input
                  type="password"
                  placeholder="At least 8 characters"
                  minLength={8}
                  aria-label="Password"
                />
                <FieldError />
              </TextField>

              <Button
                type="submit"
                className="w-full rounded-xl bg-[#205b42] py-4 font-semibold text-white transition hover:bg-[#123826]"
              >
                Register
              </Button>
            </Form>

            <div className="my-6 text-center text-xs text-gray-500">
              OR CONTINUE WITH
            </div>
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
