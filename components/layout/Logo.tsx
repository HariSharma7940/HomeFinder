import Link from "next/link";
import { FaHome } from "react-icons/fa";

type Props = {
  className?: string;
  size?: "lg" | "sm";
};

export default function Logo({ className = "", size = "lg" }: Props) {
  const isSmall = size === "sm";
  return (
    <Link
      href="/"
      className={`flex items-center font-extrabold text-brand ${
        isSmall ? "gap-2 text-lg" : "gap-2.5 text-4xl"
      } ${className}`}
    >
      <FaHome size={isSmall ? 20 : 30} />
      HomeFinder
    </Link>
  );
}