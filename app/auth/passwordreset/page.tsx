"use client";

import { useHexclaveApp } from "@hexclave/next";
import { ArrowRight, AtSign, Check, Circle, LockKeyhole } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function PasswordReset() {
  const app = useHexclaveApp();
  const searchParams = useSearchParams();
  const router = useRouter();
  const code = searchParams.get("code") || "";

  const [password, setPassword] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const rules = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "At least 1 uppercase letter", met: /[A-Z]/.test(password) },
    { label: "At least 1 number", met: /[0-9]/.test(password) },
    {
      label: "At least 1 symbol (!@#$%^&*)",
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (password !== confirmPassword) {
      setStatus("error");
      setErrorMessage("New passwords do not match.");
      return;
    }

    const failedRule = rules.find((rule) => !rule.met);
    if (failedRule) {
      setStatus("error");
      setErrorMessage(`Password requirement not met: ${failedRule.label}`);
      return;
    }

    setStatus("loading");

    try {
      const result = await app.resetPassword({ code, password });
      if (result.status === "ok") {
        toast.success("Password successfully changed");
        router.push("/auth?tab=login");
      } else {
        setStatus("error");
        setErrorMessage(
          result.error?.message || "Invalid or expired reset link",
        );
      }
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Password does not meet security requirements.",
      );
    }
  };

  if (!code) {
    return <p>Invalid password reset link. Missing verification code.</p>;
  }

  return (
    <div className="bg-white rounded-lg drop-shadow p-5 md:w-1/3 w-full h-full">
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center">
          <LockKeyhole />
        </div>
      </div>
      <h3 className="font-bold text-center text-lg md:text-3xl">
        Set New Password
      </h3>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-sm md:max-w-full mb-6"
      >
        <div className="flex flex-col mb-">
          <label className="font-semibold text-xs mb-1" htmlFor="password">
            New Password
          </label>
          <div className="relative flex items-center">
            <AtSign
              color="#6F7973"
              className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
            />
            <input
              className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
              id="password"
              type="password"
              name="password"
              autoComplete="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setPasswordTouched(true)}
            />
          </div>
        </div>

        {passwordTouched && !rules.every((rule) => rule.met) && (
          <ul>
            {rules.map((rule) => (
              <li
                className={`${rule.met ? "text-green-500" : "text-red-500"} flex items-center`}
                key={rule.label}
              >
                <span className="mr-2">
                  {rule.met ? <Check size={12} /> : <Circle size={12} />}
                </span>
                <span className="text-sm">{rule.label}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col mb-">
          <label
            className="font-semibold text-xs mb-1"
            htmlFor="confirmPassword"
          >
            Confirm New Password
          </label>
          <div className="relative flex items-center">
            <AtSign
              color="#6F7973"
              className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
            />
            <input
              className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              autoComplete="confirmPassword"
              required
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>

        {status === "error" && <p style={{ color: "red" }}>{errorMessage}</p>}

        <button
          className="rounded-lg py-3 bg-primary flex items-center justify-center h-11 w-full cursor-pointer hover:bg-primary-dark"
          type="submit"
          disabled={status === "loading"}
        >
          <span className="font-bold mr-2 text-white">
            {status === "loading" ? "Sending..." : "Set new password"}
          </span>
          <ArrowRight color="#ffffff" />
        </button>
      </form>
    </div>
  );
}
