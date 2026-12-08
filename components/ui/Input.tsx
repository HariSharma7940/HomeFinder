import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function Input({ label, id, ...props }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[13px] font-semibold leading-5 text-gray-900"
      >
        {label}
      </label>
      <input
        id={id}
        className="rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px] outline-none placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20"
        {...props}
      />
    </div>
  );
}