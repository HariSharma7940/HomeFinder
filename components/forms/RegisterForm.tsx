"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function RegisterForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // TODO: call the register API later
    console.log(form);

    setSuccess(true);
    setForm({ ...form, password: "", confirmPassword: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {success && (
        <div className="rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
          Account created successfully! You can now log in.
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <Input
        id="fullName"
        name="fullName"
        label="Full Name"
        placeholder="e.g. Dipesh Shrestha"
        value={form.fullName}
        onChange={handleChange}
        required
      />
      <Input
        id="email"
        name="email"
        label="Email"
        type="email"
        placeholder="e.g. dipesh@example.com"
        value={form.email}
        onChange={handleChange}
        required
      />
      <Input
        id="phone"
        name="phone"
        label="Phone Number"
        type="tel"
        placeholder="e.g. +977 9841234567"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <Input
        id="password"
        name="password"
        label="Password"
        type="password"
        placeholder="Minimum 6 characters"
        value={form.password}
        onChange={handleChange}
        required
      />
      <Input
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Re-enter your password"
        value={form.confirmPassword}
        onChange={handleChange}
        required
      />

      <Button type="submit">Create Account</Button>
    </form>
  );
}