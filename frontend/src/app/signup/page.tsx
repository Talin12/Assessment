"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  AuthCard,
  FormField,
  inputClassName,
  submitClassName,
} from "@/components/auth/auth-card";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api";
import { signupSchema, type SignupInput } from "@/lib/validations/auth";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (input: SignupInput) => {
    setServerError(null);
    try {
      await signup(input);
      router.push("/");
    } catch (err) {
      if (err instanceof ApiError) {
        // Surface field-level server errors (e.g. duplicate email) on the form.
        if (err.fields) {
          for (const [field, messages] of Object.entries(err.fields)) {
            if (field === "name" || field === "email" || field === "password") {
              setError(field, { type: "server", message: messages[0] });
            }
          }
        }
        if (err.message !== "Validation failed.") {
          setServerError(err.message);
        }
      } else {
        setServerError("Something went wrong. Try again.");
      }
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-gray-900 underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {serverError && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {serverError}
          </p>
        )}

        <FormField label="Name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClassName}
            placeholder="Your full name"
            {...register("name")}
          />
        </FormField>

        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClassName}
            placeholder="you@example.com"
            {...register("email")}
          />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className={inputClassName}
            placeholder="At least 8 characters"
            {...register("password")}
          />
        </FormField>

        <button type="submit" disabled={isSubmitting} className={submitClassName}>
          {isSubmitting ? "Creating account..." : "Sign up"}
        </button>
      </form>
    </AuthCard>
  );
}
