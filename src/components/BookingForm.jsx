"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Form,
  Input,
  TextArea,
  Label,
  FieldError,
  TextField,
} from "@heroui/react";

const BookingForm = ({ animal }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const bookingData = Object.fromEntries(formData);

    bookingData.animalId = animal.id;
    bookingData.animalName = animal.name;
    bookingData.animalPrice = animal.price;

    console.log(bookingData);

    e.currentTarget.reset();
    setIsSubmitted(true);
  };

  if (isPending) {
    return <p className="py-10 text-center">Loading...</p>;
  }

  if (!session) {
    return (
      <div className="mx-auto my-10 max-w-xl rounded-xl border p-8 text-center">
        <h2 className="mb-3 text-xl font-bold">Login Required</h2>
        <p className="mb-5 text-gray-500">
          You need to login before booking this animal.
        </p>
        <Link
          href="/auth/login"
          className="rounded-lg bg-[#205b42] px-6 py-3 text-white"
        >
          Login Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto my-10 w-full max-w-xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* animate.css notification */}
      {isSubmitted ? (
        <div className="animate__animated animate__zoomIn flex flex-col items-center py-8 text-center">
          <div className="animate__animated animate__bounceIn mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
            <span className="text-6xl text-green-600">✓</span>
          </div>

          <h2 className="text-2xl font-bold text-[#123826]">
            Booking Successful!
          </h2>

          <p className="mt-2 text-gray-500">
            Your booking request has been submitted successfully.
          </p>
        </div>
      ) : (
        <>
          {/* booking form */}
          <h2 className="mb-6 text-2xl font-bold text-[#123826]">
            Book This Animal
          </h2>

          <Form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <TextField
              name="name"
              isRequired
              validate={(value) => {
                if (!value) return "Name is required.";
                if (value.trim().length < 3)
                  return "Name must be at least 3 characters.";
                return null;
              }}
            >
              <Label className="font-semibold text-[#123826]">Full Name</Label>
              <Input placeholder="Enter your full name" />
              <FieldError />
            </TextField>

            <TextField
              name="email"
              type="email"
              isRequired
              validate={(value) => {
                if (!value) return "Email is required.";
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                  return "Enter a valid email address.";
                return null;
              }}
            >
              <Label className="font-semibold text-[#123826]">
                Email Address
              </Label>
              <Input placeholder="Enter your email" />
              <FieldError />
            </TextField>

            <TextField
              name="phone"
              isRequired
              validate={(value) => {
                if (!value) return "Phone number is required.";
                if (!/^\d{11,14}$/.test(value))
                  return "Enter a valid phone number (11–14 digits).";
                return null;
              }}
            >
              <Label className="font-semibold text-[#123826]">
                Phone Number
              </Label>
              <Input type="tel" placeholder="Enter your phone number" />
              <FieldError />
            </TextField>

            <TextField
              name="address"
              isRequired
              validate={(value) => {
                if (!value) return "Address is required.";
                if (value.trim().length < 10)
                  return "Address must be at least 10 characters.";
                return null;
              }}
            >
              <Label className="font-semibold text-[#123826]">
                Full Address
              </Label>
              <TextArea placeholder="Enter your full address" />
              <FieldError />
            </TextField>

            <Button
              type="submit"
              className="w-full bg-[#205b42] font-semibold text-white hover:bg-[#123826]"
            >
              Confirm Booking
            </Button>
          </Form>
        </>
      )}
    </div>
  );
};

export default BookingForm;
