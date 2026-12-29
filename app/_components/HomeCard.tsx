"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function HomeCard() {
  const [pendingAction, setPendingAction] = useState<
    "signup" | "login" | null
  >(null);

  return (
    <div className="w-full max-w-md md:p-8 p-5 bg-white rounded-3xl drop-shadow-sm">
      <div className="mb-5 rounded-xl border border-pale-dark bg-pale px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-dark">Court + shuttle split</p>
            <p className="mt-1 text-xs text-primary-gray">
              RM120 court + RM24 shuttles
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs text-primary-gray">6 players</p>
            <p className="text-xl font-bold tabular-nums text-primary-dark">
              RM24.00
            </p>
            <p className="text-xs text-primary-gray">each</p>
          </div>
        </div>
      </div>
      <Link
        href="/auth?tab=signup"
        onNavigate={() => setPendingAction("signup")}
        aria-busy={pendingAction === "signup"}
        className="flex mb-5 py-3.5 px-4 bg-primary-dark hover:bg-primary transition text-white font-bold items-center rounded-xl cursor-pointer w-full justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
      >
        <span className="mr-2">
          {pendingAction === "signup"
            ? "Opening sign up..."
            : "Get Started • Sign Up"}
        </span>
        <ArrowRight aria-hidden="true" />
      </Link>
      <p className="font-semibold text-xs text-center mb-1.5">
        New to ShuttleSplit? Create an account to start splitting
      </p>
      <Link
        href="/auth?tab=login"
        onNavigate={() => setPendingAction("login")}
        aria-busy={pendingAction === "login"}
        className="flex py-3.5 px-4 bg-pale hover:bg-pale-dark transition font-bold rounded-xl w-full cursor-pointer justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
      >
        <span>
          {pendingAction === "login"
            ? "Opening login..."
            : "Log In to Existing Account"}
        </span>
      </Link>
      <Link
        href="/help"
        className="mt-3 block text-center text-sm font-semibold text-primary-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark"
      >
        How does the cost split work?
      </Link>
    </div>
  );
}
