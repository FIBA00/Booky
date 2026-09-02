import { useState } from "react";
import { useForm } from "react-hook-form";

import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ! internal imports
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import Field from "../../../components/field.jsx";
import AuthLayout from "./authLayout.jsx";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(
      z.object({
        email: z.string().email("Enter a valid email address."),
      }),
    ),
  });
  async function submit(data) {
    await authApi.requestReset(data);
    setSent(true);
    toast.success("Reset link requested.");
  }
  return (
    <AuthLayout quote="Every reading journey gets a bookmark.">
      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-library">
        Account recovery
      </p>
      <h1 className="display mt-3 text-5xl">Find your way back.</h1>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        Enter your email and we’ll send a secure recovery link when the Booky
        backend is connected.
      </p>
      {sent ? (
        <div className="mt-8 rounded-2xl bg-moss p-5 text-sm leading-6 text-library-dark">
          Your request is ready for delivery. In development, this confirms the
          API integration path without sending an email.
        </div>
      ) : (
        <form onSubmit={handleSubmit(submit)} className="mt-8 space-y-5">
          <Field
            label="Email address"
            icon={Mail}
            register={register}
            name="email"
            error={errors.email}
          />
          <PrimaryButton icon={null} className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Requesting link…" : "Request reset link"}
          </PrimaryButton>
        </form>
      )}
      <Link
        to="/login"
        className="mt-7 inline-block text-sm font-extrabold text-library"
      >
        Return to sign in
      </Link>
    </AuthLayout>
  );
}
