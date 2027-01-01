import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export default function Input({ label, id,error, ...props }: InputProps) {
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between px-1">
        <label
          htmlFor={id}
          className="text-[10px] font-bold tracking-[0.2em] text-white/90 uppercase"
        >
          {label}
        </label>
        <div className="mx-4 h-px flex-grow bg-white/10" />
      </div>

      <input
        id={id}
        {...props}
        className={`w-full rounded-xl border ${
          error ? "border-red-500" : "border-orange-200/15" }  bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40 transition focus:border-amber-400 ${props.className ?? ""}`}
      />

       {error && (
        <p className="px-1 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}