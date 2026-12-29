import { Calculator, CircleCheck } from "lucide-react";

interface PriceSplitProps {
  courtDuration: number;
  courtRentalFee: number;
  shuttles: number;
  eachShuttlePrice: number;
  numberOfPlayers: number;
  canSubmit: boolean;
  mode?: "create" | "edit";
  isSubmitting?: boolean;
  isSaved?: boolean;
}

export default function PriceSplit({
  courtDuration,
  courtRentalFee,
  shuttles,
  eachShuttlePrice,
  numberOfPlayers,
  canSubmit,
  mode = "create",
  isSubmitting = false,
  isSaved = false,
}: PriceSplitProps) {
  const sessionTotal = shuttles * eachShuttlePrice + courtRentalFee;
  const splitPerPerson = sessionTotal / numberOfPlayers;
  const submitLabel = mode === "edit" ? "Save Changes" : "Split Now";
  return (
    <>
      <div className="relative md:rounded-2xl md:border md:border-pale-dark md:bg-white md:p-6 md:shadow-sm">
        <div className="mb-4 hidden md:block">
          <h2 className="text-3xl font-bold text-gray-900">Split Breakdown</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Automatic equal allocation
          </p>
        </div>
        <div className="space-y-2 border-b border-gray-100 mb-6 pb-4 hidden md:block">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5 text-gray-800 font-medium">
              Court Rental
              {courtDuration == null ? "" : ` (${courtDuration} hrs)`}
            </div>
            <span className="font-bold text-gray-900">
              {courtRentalFee == null ? "-" : `RM ${courtRentalFee.toFixed(2)}`}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5 text-gray-800 font-medium">
              Shuttlecocks{" "}
              {shuttles == null && eachShuttlePrice == null
                ? ""
                : `(${shuttles} × RM ${eachShuttlePrice.toFixed(2)})`}
            </div>
            <span className="font-bold text-gray-900">
              RM {(shuttles * eachShuttlePrice).toFixed(2)}
            </span>
          </div>
        </div>
        <div className="justify-between items-end mb-6 hidden md:flex">
          <span className="font-semibold">Total</span>
          <h3 className="font-bold text-primary-dark text-3xl">
            RM {sessionTotal.toFixed(2)}
          </h3>
        </div>
        <div className="bg-pale md:flex items-center p-4 rounded-xl mb-6 hidden">
          <div className="bg-white shadow-xl flex items-center justify-center w-15 h-15 rounded-lg mr-4">
            <Calculator className="text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] mb-1">
              {sessionTotal.toFixed(2)} ÷{" "}
              {numberOfPlayers == null ? "-" : `${numberOfPlayers} PLAYERS`}
            </span>
            <div>
              <span className="font-bold text-xl">
                RM {splitPerPerson.toFixed(2)}
              </span>
              <span>/ person</span>
            </div>
          </div>
        </div>
        <div className="bg-pale p-4 rounded mb-14 md:hidden">
          <div className="grid grid-cols-2 text-xs mb-3 gap-1 [&>*:nth-child(even)]:text-right">
            <span className="text-[#3F4944] font-bold">SPLIT BREAKDOWN</span>
            <span className="font-bold text-[#006C4B]">EQUAL SPLIT</span>
            <span>
              Court Rental{" "}
              {courtDuration == null ? "" : `(${courtDuration} hrs)`}
            </span>
            <span className="font-semibold">
              {courtRentalFee == null ? "-" : `RM ${courtRentalFee}`}
            </span>
            <span>
              Shuttlecocks (
              {shuttles == null && eachShuttlePrice == null
                ? ""
                : `(${shuttles} × RM ${eachShuttlePrice.toFixed(2)})`}
              )
            </span>
            <span className="font-semibold">
              RM {(shuttles * eachShuttlePrice).toFixed(2)}
            </span>
            <span className="text-sm font-bold">Total</span>
            <span className="text-sm font-bold">
              RM {sessionTotal.toFixed(2)}
            </span>
          </div>
          <div className="grid grid-cols-2 bg-pale-dark p-2.5 text-xs">
            <div className="flex items-center">
              <Calculator className="text-primary" />
              <span>
                {sessionTotal.toFixed(2)} ÷{" "}
                {numberOfPlayers == null ? "-" : `${numberOfPlayers} PLAYERS`}
              </span>
            </div>
            <span className="flex items-center justify-end text-primary-dark font-bold text-sm">
              RM {splitPerPerson.toFixed(2)} / person
            </span>
          </div>
        </div>
        <div className="fixed bottom-4 left-6 right-5 z-50 rounded-2xl border border-white/10 bg-purple-dark p-4 shadow-xl md:static md:p-5">
          <div className="text-xs text-gray-400 font-semibold mb-1 md:mb-2">
            SPLIT PER PERSON
          </div>
          <div className="flex md:flex-col items-center md:items-baseline justify-between">
            <div className="text-2xl md:text-4xl font-bold text-[#68FCBF] md:mb-4">
              RM {splitPerPerson.toFixed(2)}
            </div>
            <button
              type="submit"
              form="badminton-form"
              disabled={!canSubmit || isSubmitting || isSaved}
              aria-label={
                isSaved
                  ? "Session saved"
                  : isSubmitting
                    ? mode === "edit"
                      ? "Saving changes"
                      : "Saving session"
                    : canSubmit
                      ? submitLabel
                      : "Add a guest player to continue"
              }
              className="md:w-full md:justify-center bg-primary-light text-primary-dark cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
            >
              {isSaved ? (
                <CircleCheck aria-hidden="true" />
              ) : isSubmitting ? (
                "Saving..."
              ) : !canSubmit ? (
                "Add a player first"
              ) : (
                `${submitLabel}`
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
