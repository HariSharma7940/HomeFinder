import Link from "next/link";
import RegisterForm from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      <div className="mt-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
        <p className="mt-3 text-[15px] text-gray-500">
          Join HomeFinder to start browsing properties.
        </p>
      </div>

      <div className="mt-7 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-[15px] font-medium text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand">
          Login
        </Link>
      </p>
    </>
  );
}