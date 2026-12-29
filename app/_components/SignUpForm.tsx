"use client";

import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface SignUpFormProps {
  firstName: string;
  lastName: string;
  newEmail: string;
  newPassword: string;
  confirmPassword: string;
  showPassword: boolean;
  newLoading: boolean;
  newError: string | null;
  setFirstName: Dispatch<SetStateAction<string>>;
  setLastName: Dispatch<SetStateAction<string>>;
  setNewEmail: Dispatch<SetStateAction<string>>;
  setNewPassword: Dispatch<SetStateAction<string>>;
  setShowPassword: Dispatch<SetStateAction<boolean>>;
  setConfirmPassword: Dispatch<SetStateAction<string>>;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export default function SignUpForm({
  firstName,
  lastName,
  newEmail,
  newPassword,
  confirmPassword,
  showPassword,
  newLoading,
  newError,
  setFirstName,
  setLastName,
  setNewEmail,
  setNewPassword,
  setShowPassword,
  setConfirmPassword,
  handleSubmit,
}: SignUpFormProps) {
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-sm md:max-w-full"
    >
      <div className="flex gap-3">
        <div className="flex flex-col grow">
          <label className="font-semibold text-xs mb-1" htmlFor="firstName">
            First Name
          </label>
          <div className="relative flex items-center">
            <input
              className="py-2.5 pl-4.5 pr-3 bg-pale rounded w-full grow"
              id="firstName"
              type="text"
              name="firstName"
              autoComplete="given-name"
              required
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-col grow">
          <label className="font-semibold text-xs mb-1" htmlFor="lastName">
            Last Name
          </label>
          <div className="relative flex items-center">
            <input
              className="py-2.5 pl-4.5 pr-3 bg-pale rounded w-full grow"
              id="lastName"
              type="text"
              name="lastName"
              autoComplete="family-name"
              required
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <label className="font-semibold text-xs mb-1" htmlFor="newEmail">
          Email
        </label>
        <div className="relative flex items-center">
          <UserRound
            color="#6F7973"
            className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
          />
          <input
            className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
            id="newEmail"
            type="email"
            name="newEmail"
            autoComplete="email"
            required
            placeholder="Your email address"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center justify-between">
          <label className="font-semibold text-xs mb-1" htmlFor="newPassword">
            Password
          </label>
        </div>

        <div className="relative flex items-center">
          <LockKeyhole
            color="#6F7973"
            className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
          />
          <input
            className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
            id="newPassword"
            type={showPassword ? "text" : "password"}
            name="newPassword"
            placeholder="Your password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide passwords" : "Show passwords"}
            className="absolute right-3.5 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? (
              <Eye className="h-5 w-5" />
            ) : (
              <EyeOff className="h-5 w-5" />
            )}
          </button>
        </div>
        {newError && (
          <span className="mt-1 font-semibold text-xs text-red-500" role="alert">
            {newError}
          </span>
        )}
      </div>
      <div className="flex flex-col">
        <div className="flex items-center justify-between">
          <label
            className="font-semibold text-xs mb-1"
            htmlFor="confirmPassword"
          >
            Confirm Password
          </label>
        </div>

        <div className="relative flex items-center">
          <LockKeyhole
            color="#6F7973"
            className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
          />
          <input
            className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide passwords" : "Show passwords"}
            className="absolute right-3.5 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? (
              <Eye className="h-5 w-5" />
            ) : (
              <EyeOff className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <button
        className="rounded-lg py-3 bg-primary flex items-center justify-center h-11 w-full cursor-pointer hover:bg-primary-dark"
        type="submit"
        disabled={newLoading}
        aria-busy={newLoading}
      >
        <span className="font-bold mr-2 text-white">
          {newLoading ? "Creating account..." : "Create account"}
        </span>
        <ArrowRight color="#ffffff" />
      </button>
    </form>
  );
}
