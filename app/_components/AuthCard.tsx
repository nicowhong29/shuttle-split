"use client";

import { ArrowLeft, UserRound } from "lucide-react";
import LoginForm from "./LoginForm";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import SocialLoginSection from "@/app/_components/SocialLoginSection";
import SignUpForm from "@/app/_components/SignUpForm";
import { useHexclaveApp } from "@hexclave/next";
import Link from "next/link";
import {
  clearDisplayNameCookies,
  clearEmailCookies,
  setDisplayNameCookies,
  setEmailCookies,
} from "../actions/auth";

export default function AuthCard() {
  const app = useHexclaveApp();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [newError, setNewError] = useState<string | null>(null);
  const [newLoading, setNewLoading] = useState(false);

  const currentTab = searchParams.get("tab") === "signup" ? "signup" : "login";

  const handleTabChange = (tab: "signup" | "login") => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewError(null);
    setError(null);
    setNewLoading(true);
    setLoading(true);
    if (currentTab === "signup") {
      if (newPassword !== confirmPassword) {
        setNewError(
          "Passwords don't match. Enter the same password in both fields.",
        );
        setNewLoading(false);
        return;
      }
      try {
        const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
        if (fullName) {
          await setDisplayNameCookies(firstName, lastName);
        }
        const result = await app.signUpWithCredential({
          email: newEmail,
          password: newPassword,
        });
        if (result.status === "error") {
          setNewError(
            result.error.message ||
              "We couldn't create your account. Check your details and try again.",
          );
          await clearDisplayNameCookies();
        }
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "We couldn't create your account. Check your details and try again.";
        setNewError(errorMessage);
      } finally {
        setNewLoading(false);
      }
    } else {
      try {
        if (rememberMe) {
          await setEmailCookies(email);
        } else {
          await clearEmailCookies();
        }
        const result = await app.signInWithCredential({
          email,
          password,
        });
        if (result.status === "error") {
          setError(
            result.error.message ||
              "We couldn't log you in. Check your email and password and try again.",
          );
        }
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "We couldn't log you in. Check your email and password and try again.";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleOAuthSignIn = async (provider: "google") => {
    await app.signInWithOAuth(provider);
  };

  return (
    <div className="bg-white rounded-lg drop-shadow p-5 md:w-1/3 w-full h-full">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to ShuttleSplit
      </Link>
      {/* Tabs */}
      <div
        className="flex items-center gap-1 rounded-xl bg-pale p-1.5 mb-4"
        role="tablist"
        aria-label="Account access"
      >
        <button
          type="button"
          id="login-tab"
          role="tab"
          aria-selected={currentTab === "login"}
          aria-controls="auth-panel"
          onClick={() => handleTabChange("login")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark ${
            currentTab === "login"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Log in
        </button>

        <button
          type="button"
          id="signup-tab"
          role="tab"
          aria-selected={currentTab === "signup"}
          aria-controls="auth-panel"
          onClick={() => handleTabChange("signup")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark ${
            currentTab === "signup"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Sign up
        </button>
      </div>
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center">
          <UserRound />
        </div>
      </div>
      <h3 className="font-bold text-center text-lg md:text-3xl">
        {currentTab === "signup"
          ? "Join ShuttleSplit"
          : "Welcome to ShuttleSplit"}
      </h3>
      <p className="text-xs text-center mb-4 md:text-sm">
        {currentTab === "signup"
          ? "Create an account to save sessions and split court and shuttle costs."
          : "Log in to manage sessions and split match costs."}
      </p>
      <div
        id="auth-panel"
        role="tabpanel"
        aria-labelledby={currentTab === "signup" ? "signup-tab" : "login-tab"}
      >
        {currentTab === "login" ? (
          <LoginForm
            email={email}
            password={password}
            rememberMe={rememberMe}
            showPassword={showPassword}
            error={error}
            loading={loading}
            setEmail={setEmail}
            setPassword={setPassword}
            setRememberMe={setRememberMe}
            setShowPassword={setShowPassword}
            handleSubmit={handleSubmit}
          />
        ) : (
          <SignUpForm
            firstName={firstName}
            lastName={lastName}
            newEmail={newEmail}
            newPassword={newPassword}
            showPassword={showPassword}
            setFirstName={setFirstName}
            setLastName={setLastName}
            setNewEmail={setNewEmail}
            setNewPassword={setNewPassword}
            confirmPassword={confirmPassword}
            setShowPassword={setShowPassword}
            setConfirmPassword={setConfirmPassword}
            handleSubmit={handleSubmit}
            newLoading={newLoading}
            newError={newError}
          />
        )}
      </div>
      <SocialLoginSection
        provider={"google"}
        handleOAuthSignIn={handleOAuthSignIn}
      />
    </div>
  );
}
