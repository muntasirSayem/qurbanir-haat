"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import UpdateProfile from "./UpdateProfile";
import { redirect } from "next/navigation";
import Loading from "../all-animals/loading";

const ProfilePage = () => {
  const { data, isPending } = authClient.useSession();

  if (isPending) {
    return <Loading/>;
  }

  if (!data?.user) {
    redirect("/auth/login");
  }

  const user = data?.user;

  return (
    <div className=" max-w-6xl mx-auto my-12 px-4">
      {/* title */}
      <div>
        <h1 className="mb-8 text-2xl font-bold text-[#244536]">My Profile</h1>
      </div>
      {/* profile card */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#eaf0df] text-xl font-bold text-[#24513d]">
            {user?.image ? (
              <Image
                src={user?.image || "/default-avatar.png"}
                alt="Profile"
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 rounded-full object-cover"
              />
            ) : (
              "U"
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#244536]">
              {user?.name || "Username"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {user?.email || "User Email"}
            </p>
          </div>
        </div>

        <div className="my-5 border-t border-gray-100" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-gray-500">Full name</p>
            <p className="text-sm font-medium text-gray-900">
              {user?.name || "Username"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Email address</p>
            <p className="text-sm font-medium text-gray-900">
              {user?.email || "User Email"}
            </p>
          </div>
        </div>

        <div className="mt-2 flex justify-end">
          <UpdateProfile user={user} />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
