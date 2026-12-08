"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { currentUser } from "@/data/user";

export default function EditProfileForm() {
  const [form, setForm] = useState({
    fullName: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
  });
  const [saved, setSaved] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: save to the API later
    console.log(form);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {saved && (
        <div className="rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
          Profile updated successfully.
        </div>
      )}

      <div className="flex items-start gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white">
          {form.fullName.trim().charAt(0).toUpperCase() || "?"}
        </div>
        <span className="mt-1 text-[13px] font-semibold text-gray-900">
          Profile Image
        </span>
      </div>

      <Input
        id="fullName"
        name="fullName"
        label="Full Name"
        value={form.fullName}
        onChange={handleChange}
        required
      />
      <Input
        id="email"
        name="email"
        label="Email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <Input
        id="phone"
        name="phone"
        label="Phone"
        type="tel"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <Button type="submit">Save Changes</Button>
    </form>
  );
}