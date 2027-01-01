"use client";

import { useState,InputHTMLAttributes } from "react";
import Input from "./Input";

type PasswordInputProps =
  InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
  };

export default function PasswordInput({
  label,
  id,
  error,
...props
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        label={label}
        id={id}
        type={showPassword ? "text" : "password"}
        error={error}
        {...props}
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 top-[38px] text-sm text-gray-400 hover:text-amber-400"
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}