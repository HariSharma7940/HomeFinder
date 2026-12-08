import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "danger" | "success";
};

const styles = {
  primary: "bg-brand hover:bg-brand-dark",
  danger: "bg-danger hover:bg-red-700",
  success: "bg-success hover:bg-green-600",
};

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: Props) {
  return (
    <button
      className={`h-[50px] w-full rounded-xl text-sm font-bold text-white shadow-md transition-colors disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}