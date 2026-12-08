import Link from "next/link";
import { X } from "lucide-react";

type Props = {
  title: string;
  closeHref: string;
  children?: React.ReactNode;
};

export default function PageHeader({ title, closeHref, children }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <div className="flex items-center gap-4">
        {children}
        <Link
          href={closeHref}
          aria-label="Close"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-surface text-gray-500 hover:bg-gray-100"
        >
          <X size={16} />
        </Link>
      </div>
    </div>
  );
}