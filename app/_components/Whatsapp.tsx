"use client";

import { Clipboard, SendHorizontal } from "lucide-react";
import { useEffect, useId, useState } from "react";
import {
  DownloadReceiptButton,
  type ReceiptData,
} from "@/app/_components/DownloadReceiptButton";

interface WhatsappProps extends ReceiptData {
  courtNumber?: number | null;
  courtTime?: string | null;
  receiptUrl?: string | null;
}

export default function Whatsapp({
  sessionId,
  location,
  sessionDate,
  courtNumber,
  courtTime,
  receiptUrl,
  courtDuration,
  courtCost,
  shuttleType,
  shuttlesUsed,
  shuttleCost,
  totalPlayers,
  paidPlayers,
  totalPrice,
  perPersonPrice,
  players,
}: WhatsappProps) {
  const matchDetails = [
    sessionDate,
    courtTime?.trim() || null,
    courtNumber != null && courtNumber > 0 ? `Court ${courtNumber}` : null,
  ]
    .filter(Boolean)
    .join(" • ");

  const templates =
    `${location} Match Summary\n` +
    (matchDetails ? `${matchDetails}\n` : "") +
    `Court (${courtDuration}h): RM ${courtCost.toFixed(2)}\n` +
    `Shuttles (${shuttlesUsed}x ${shuttleType}): RM ${shuttleCost.toFixed(2)}\n` +
    `Total: RM ${totalPrice.toFixed(2)} • RM ${perPersonPrice.toFixed(2)} / person\n` +
    `Players: ${players.map((player) => player.name).join(", ")}` +
    (receiptUrl ? `\nReceipt: ${receiptUrl}` : "");

  const [text, setText] = useState(templates);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const previewId = useId();

  useEffect(() => {
    if (copyStatus !== "copied") {
      return;
    }

    const timeoutId = window.setTimeout(() => setCopyStatus("idle"), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [copyStatus]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <>
      <div className="flex items-center mb-1 md:mb-4">
        <SendHorizontal className="mr-1" />
        <label htmlFor={previewId} className="font-bold text-xs md:text-2xl">
          Outgoing Preview
        </label>
      </div>
      <div className="md:mb-2">
        <textarea
          id={previewId}
          rows={7}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setCopyStatus("idle");
          }}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-lg font-semibold"
        />
      </div>
      <div className="grid grid-cols-2 items-start gap-2 mt-3 md:flex md:items-center md:justify-end">
        <button
          type="button"
          onClick={handleCopySummary}
          className="flex w-full md:w-auto min-h-11 items-center justify-center bg-[#006C4B] py-3 px-2 sm:px-3 md:px-6 text-white rounded-xl cursor-pointer text-xs sm:text-sm md:text-base"
        >
          <Clipboard className="mr-1.5 h-4 w-4 shrink-0 md:mr-2 md:h-5 md:w-5" />
          <span className="font-semibold leading-tight text-center">
            {copyStatus === "copied"
              ? "Copied!"
              : copyStatus === "error"
                ? "Copy failed"
                : "Copy Summary"}
          </span>
        </button>
        <DownloadReceiptButton
          sessionId={sessionId}
          location={location}
          sessionDate={sessionDate}
          courtDuration={courtDuration}
          courtCost={courtCost}
          shuttleType={shuttleType}
          shuttlesUsed={shuttlesUsed}
          shuttleCost={shuttleCost}
          totalPrice={totalPrice}
          perPersonPrice={perPersonPrice}
          players={players}
          totalPlayers={totalPlayers}
          paidPlayers={paidPlayers}
        />
      </div>
      {copyStatus === "error" && (
        <p className="mt-2 text-right text-sm text-red-600" role="alert">
          Could not copy the summary. Select the text and copy it manually.
        </p>
      )}
    </>
  );
}
