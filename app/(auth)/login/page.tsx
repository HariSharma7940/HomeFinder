import Link from "next/link";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <>
      <div data-page="login" className="mt-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
        <p className="mt-3 text-[15px] text-gray-500">
          Sign in to explore available properties.
        </p>
      </div>

      <div className="mt-7 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
        <LoginForm />
      </div>

      <p className="mt-6 text-center text-[15px] font-medium text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-bold text-brand">
          Create an account
        </Link>
      </p>
    </>
  );
}