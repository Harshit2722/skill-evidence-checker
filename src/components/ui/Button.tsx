import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const styles = {
    primary:
      "bg-gradient-to-r from-amber-300 to-orange-500 text-black hover:brightness-110",
    secondary:
      "border border-orange-200/20 bg-black/30 text-white hover:border-amber-400",
  };

  return (
    <button
      {...props}
      className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}