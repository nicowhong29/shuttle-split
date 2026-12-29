"use client";

import { useHexclaveApp } from "@hexclave/next";
import { ArrowRight, AtSign, ChevronRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function ForgotPassword() {
  const app = useHexclaveApp();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const result = await app.sendForgotPasswordEmail(email);
      if (result.status === "ok") {
        setStatus("sent");
        toast.success("Reset link sent", {
          description: `Check ${email} for your password reset instructions.`,
        });
      } else {
        setStatus("error");
        setErrorMessage(
          result.error?.message ||
            "We couldn't send the reset link. Check the email address and try again.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "We couldn't send the reset link. Check the email address and try again.",
      );
    }
  };
  return (
    <div className="bg-white rounded-lg drop-shadow p-5 md:w-1/3 w-full h-full">
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center">
          <LockKeyhole />
        </div>
      </div>
      <h3 className="font-bold text-center text-lg md:text-3xl">
        Reset your password
      </h3>
      <p className="text-xs text-center mb-4 md:text-sm">
        Enter the email address you use for ShuttleSplit. We’ll send a password reset link.
      </p>
      {status === "sent" ? (
        <div className="mb-6 rounded-lg bg-pale p-4 text-center" role="status">
          <p className="font-bold">Check your email</p>
          <p className="mt-1 text-sm">
            We sent reset instructions to <strong>{email}</strong>.
          </p>
        </div>
      ) : (
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-sm md:max-w-full mb-6"
      >
        <div className="flex flex-col mb-">
          <label className="font-semibold text-xs mb-1" htmlFor="email">
            Email
          </label>
          <div className="relative flex items-center">
            <AtSign
              color="#6F7973"
              className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
            />
            <input
              className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {status === "error" && (
          <p className="text-sm font-semibold text-red-600" role="alert">
            {errorMessage}
          </p>
        )}

        <button
          className="rounded-lg py-3 bg-primary flex items-center justify-center h-11 w-full cursor-pointer hover:bg-primary-dark"
          type="submit"
          disabled={status === "loading"}
        >
          <span className="font-bold mr-2 text-white">
            {status === "loading" ? "Sending link..." : "Send reset link"}
          </span>
          <ArrowRight color="#ffffff" />
        </button>
      </form>
      )}

      <div className="bg-pale p-4 rounded-2xl">
        <p className="text-sm flex items-center justify-center">
          <span className="mr-2">Remember your password?</span>
          <Link
            className="flex items-center font-bold text-primary-dark cursor-pointer"
            href="/auth?tab=login"
          >
            <span className="mr-1 text-sm">Log in</span>{" "}
            <ChevronRight size={16} />
          </Link>
        </p>
      </div>
    </div>
  );
}
