"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import {useRouter} from "next/navigation";

import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";

type LoginFormData = {  
  email: string;
  password: string;
};

type LoginFormErrors = Partial<Record<keyof LoginFormData, string>>;

function validate(formData: LoginFormData): LoginFormErrors {
  const validationErrors: LoginFormErrors = {};
  const email = formData.email.trim();
  const password = formData.password;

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

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormData, string>>
  >({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!serverError) return;

    const timeout = window.setTimeout(() => {
      setServerError("");
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [serverError]);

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

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    
    try{
        const result = await signIn("credentials", {
            email: formData.email.trim(),
            password: formData.password,
            redirect: false,
    });

       if (result?.error) {
            setServerError("Invalid email or password.");
            return;
        }

        setFormData({
            email: "",
            password: "",
            });

        router.push("/dashboard");
        router.refresh();
    }
    catch(err){
        setServerError("Something went wrong. Please try again.");
        console.error("Error during login:", err);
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
        {isSubmitting ? "Signing in..." : "Sign in →"}
      </Button>
    </form>
  );
}