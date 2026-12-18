"use client";

import { Button, Form, Input, Label, Modal, TextField } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const UpdateProfile = ({ user }) => {
  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userInfo = Object.fromEntries(formData.entries());

    const { error } = await authClient.updateUser({
      name: userInfo.name,
      image: userInfo.image,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Profile updated successfully!");
  };

  return (
    <Modal>
      {/* Modal Trigger */}
      <Button className="rounded-lg bg-[#205c43] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#174832]">
        Update information
      </Button>

      {/* Modal Content */}
      <Modal.Backdrop variant="blur">
        <Modal.Container size="lg">
          <Modal.Dialog className="rounded-2xl bg-white p-5 text-gray-900 shadow-xl sm:p-8">
            <Modal.CloseTrigger />

            <Modal.Header className="mb-5">
              <Modal.Heading className="text-2xl font-bold text-[#244536] sm:text-3xl">
                Update Information
              </Modal.Heading>
            </Modal.Header>

            <Modal.Body>
              <Form onSubmit={handleUpdate} className="flex flex-col gap-5">
                {" "}
                {/* Profile Photo URL */}
                <TextField className="flex flex-col gap-2">
                  <Label htmlFor="image" className="text-xs font-medium">
                    Profile photo URL
                  </Label>

                  <Input
                    id="image"
                    name="image"
                    type="url"
                    defaultValue={user?.image || ""}
                    placeholder="https://example.com/photo.jpg"
                    className="h-12 rounded-lg bg-[#f5f5e9] px-3"
                  />
                </TextField>
                {/* Full Name */}
                <TextField className="flex flex-col gap-2">
                  <Label htmlFor="name" className="text-xs font-medium">
                    Full name
                  </Label>

                  <Input
                    id="name"
                    name="name"
                    type="text"
                    defaultValue={user?.name || ""}
                    placeholder="Your full name"
                    className="h-12 rounded-lg bg-[#f5f5e9] px-3"
                  />
                </TextField>
                {/* Save Button */}
                <Button
                  slot="close"
                  type="submit"
                  className="mt-2 h-12 w-full rounded-lg bg-[#205c43] text-sm font-semibold text-white hover:bg-[#174832]"
                >
                  Save changes
                </Button>
              </Form>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default UpdateProfile;
