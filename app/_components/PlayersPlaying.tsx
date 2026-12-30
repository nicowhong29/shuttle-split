"use client";

import { setParticipantPaid } from "@/app/actions/sessions";
import { Circle, CircleCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

interface PlayersPlayingProps {
  participantId: string;
  sessionId: string;
  initials: string;
  name: string;
  paid: boolean;
  money: string;
  canEdit?: boolean;
}

export default function PlayersPlaying({
  participantId,
  sessionId,
  initials,
  name,
  paid,
  money,
  canEdit = true,
}: PlayersPlayingProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleTogglePaid = () => {
    setError(null);
    const nextPaid = !paid;
    startTransition(async () => {
      const result = await setParticipantPaid(
        sessionId,
        participantId,
        nextPaid,
      );
      if ("error" in result) {
        setError(result.error);
        return;
      }

      router.refresh();
    });
  };

  return (
    <>
      <div className="bg-pale p-2 md:p-4 flex justify-between rounded-lg mb-2 last:mb-0">
        <div className="flex items-center">
          <span className="bg-primary text-white font-bold mr-3 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full text-xs md:text-base shrink-0">
            {initials}
          </span>
          <div className="flex flex-col">
            <span className="font-bold text-sm md:text-base">{name}</span>
            <span className="text-xs md:text-xl font-bold">RM {money}</span>
          </div>
        </div>
        <div className="flex items-center">
          {canEdit ? (
            <button
              type="button"
              className={`flex items-center rounded-2xl py-1.5 px-3 transition-colors disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer ${
                paid
                  ? "bg-primary/15 text-primary-dark enabled:hover:bg-primary/25"
                  : "bg-pale-dark enabled:hover:bg-pale-light"
              }`}
              onClick={handleTogglePaid}
              disabled={isPending}
              aria-busy={isPending}
              aria-pressed={paid}
              aria-label={
                paid ? `Mark ${name} as unpaid` : `Mark ${name} as paid`
              }
              title={paid ? "Click to mark unpaid" : "Click to mark paid"}
            >
              {paid ? (
                <CircleCheck className="mr-1" size={20} aria-hidden="true" />
              ) : (
                <Circle size={20} className="mr-1" aria-hidden="true" />
              )}
              <span className="font-semibold text-sm">
                {isPending ? "Saving..." : paid ? "Paid" : "Mark Paid"}
              </span>
            </button>
          ) : (
            <div className="flex items-center bg-pale-dark rounded-2xl py-1.5 px-3">
              {paid ? (
                <CircleCheck className="mr-1" size={20} aria-hidden="true" />
              ) : (
                <Circle className="mr-1" size={20} aria-hidden="true" />
              )}
              <span className="font-semibold text-sm">
                {paid ? "Paid" : "Unpaid"}
              </span>
            </div>
          )}
        </div>
      </div>
      {error && (
        <p className="mb-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
