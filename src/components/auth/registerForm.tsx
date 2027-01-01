"use client";

import { useEffect, useState } from "react";
import {useRouter} from "next/navigation";

import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

type RegisterFormErrors = Partial<Record<keyof RegisterFormData, string>>;

function validate(formData: RegisterFormData): RegisterFormErrors {
  const validationErrors: RegisterFormErrors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const password = formData.password;

  if (name.length < 2) {
    validationErrors.name = "Name must be at least 2 characters long";
  } else if (!/^[\p{L} ]+$/u.test(formData.name)) {
    validationErrors.name = "Name can only contain letters and spaces";
  }

  if (
    !/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/.test(
      email,
    )
  ) {
    validationErrors.email = "Enter a valid email address";
  }

  if (password.length < 8) {
    validationErrors.password = "Password must contain at least 8 characters";
  } else if (password.length > 128) {
    validationErrors.password =
      "Password must contain no more than 128 characters";
  } else if (!/[a-z]/.test(password)) {
    validationErrors.password = "Password must contain a lowercase letter";
  } else if (!/[A-Z]/.test(password)) {
    validationErrors.password = "Password must contain an uppercase letter";
  } else if (!/[0-9]/.test(password)) {
    validationErrors.password = "Password must contain a number";
  } else if (!/[^A-Za-z0-9\s]/.test(password)) {
    validationErrors.password = "Password must contain a symbol";
  }

  return validationErrors;
}

export default function RegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterFormData, string>>
  >({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!serverError && !successMessage) return;

    const timeout = window.setTimeout(() => {
      setServerError("");
      setSuccessMessage("");
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [serverError, successMessage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

     setErrors({});
     setServerError("");
     setSuccessMessage("");

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    
    try{
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
            setServerError(data.message);
            return;
        }

        setSuccessMessage("Account created successfully!");
        setFormData({
            name: "",
            email: "",
            password: "",
            });

        router.push("/login");
    }
    catch(err){
        setServerError("Something went wrong. Please try again.");
        console.error("Error during registration:", err);
    }
    finally{
        setIsSubmitting(false);
    }

  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && (
        <p className="text-sm text-red-400">{serverError}</p>
      )}

      {successMessage && (
        <p className="text-sm text-green-400">{successMessage}</p>
      )}
      <Input
        label="Full name"
        id="name"
        name="name"
        placeholder="Your name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
      />

      <Input
        label="Email address"
        id="email"
        name="email"
        placeholder="name@example.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />

      <PasswordInput
        label="Password"
        id="password"
        name="password"
        placeholder="Create password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
      />


      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 text-sm shadow-xl shadow-amber-500/5"
      >
        {isSubmitting ? "Creating account..." : "Create account →"}
      </Button>
    </form>
  );
}