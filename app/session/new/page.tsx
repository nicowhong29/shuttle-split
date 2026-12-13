"use client";

import AddGuest from "@/app/_components/AddGuest";
import BackButton from "@/app/_components/BackButton";
import InputType from "@/app/_components/InputType";
import Players from "@/app/_components/Players";
import PriceSplit from "@/app/_components/PriceSplit";
import { createSession } from "@/app/actions/sessions";
import {
  Calendar,
  Clock,
  Hash,
  Hourglass,
  MapPin,
  MapPinned,
  Minus,
  Plus,
  User,
  UserPlus,
  Whistle,
} from "lucide-react";
import { useUser } from "@hexclave/next";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const formInputs = [
  {
    field: "tubeType" as const,
    title: "TUBE GRADE",
    placeholder: "e.g. Yonex AS-30",
    allotment: "pcs / tube",
    amount: "12",
    optional: true,
  },
  {
    field: "tubePrice" as const,
    title: "TUBE PRICE",
    placeholder: "e.g. 40.00",
    allotment: " / shuttle",
    amount: "12",
    optional: false,
  },
];

interface GuestPlayer {
  id: number;
  initials: string;
  name: string;
  phoneNumber: string;
  isHost: false;
  amountOwed: string;
  hasPaid: boolean;
}

function getNextHalfHourTime() {
  const nextTime = new Date();
  const minutesUntilNextInterval = 30 - (nextTime.getMinutes() % 30);
  nextTime.setMinutes(nextTime.getMinutes() + minutesUntilNextInterval, 0, 0);

  return `${String(nextTime.getHours()).padStart(2, "0")}:${String(
    nextTime.getMinutes(),
  ).padStart(2, "0")}`;
}

export default function AddSession() {
  const router = useRouter();
  const user = useUser();
  console.log(user);
  const hostName = user?.displayName?.trim() || "Host";
  const hostNameParts = hostName.split(/\s+/);
  const hostInitials =
    hostNameParts.length > 1
      ? `${hostNameParts[0][0]}${hostNameParts[hostNameParts.length - 1][0]}`
      : hostName.slice(0, 2);
  const [guestPlayers, setGuestPlayers] = useState<GuestPlayer[]>([]);
  const nextGuestPlayerId = useRef(4);
  const hostPlayer = {
    id: 1,
    initials: hostInitials.toUpperCase(),
    name: hostName,
    isHost: true,
  };
  const players =
    guestPlayers.length === 0 ? [hostPlayer] : [hostPlayer, ...guestPlayers];
  const canSubmit = players.length >= 2;

  const [venue, setVenue] = useState("");
  const [duration, setDuration] = useState("1");
  const courtDuration = duration === "" ? 0 : Number(duration);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [courtNumber, setCourtNumber] = useState("");
  const [courtPrice, setCourtPrice] = useState("0");
  const courtRentalFee = courtPrice === "" ? 0 : Number(courtPrice);
  const badmintonPlayers = players.length;
  const [tubeType, setTubeType] = useState("");
  const [tubePrice, setTubePrice] = useState<number>();
  const [tubePriceInput, setTubePriceInput] = useState("");
  const [shuttlesUsed, setShuttlesUsed] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [savedSessionId, setSavedSessionId] = useState<string | null>(null);
  const shuttlePrice = tubePrice == null ? 0 : tubePrice / 12;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setTime((currentTime) => currentTime || getNextHalfHourTime());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  const handleIncrement = () => {
    setSavedSessionId(null);
    setShuttlesUsed((prev) => (prev += 1));
  };

  const handleDecrement = () => {
    setSavedSessionId(null);
    setShuttlesUsed((prev) => (prev -= 1));
  };

  const handleRemovePlayer = (playerId: number) => {
    setSavedSessionId(null);
    setGuestPlayers((currentPlayers) =>
      currentPlayers.filter((player) => player.id !== playerId),
    );
  };

  const handleAddGuest = ({
    name,
    phoneNumber,
  }: {
    name: string;
    phoneNumber: string;
  }) => {
    setSavedSessionId(null);
    const nameParts = name.split(/\s+/);
    const initials =
      nameParts.length > 1
        ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`
        : name.slice(0, 2);

    setGuestPlayers((currentPlayers) => [
      ...currentPlayers,
      {
        id: nextGuestPlayerId.current++,
        initials: initials.toUpperCase(),
        name,
        phoneNumber,
        isHost: false,
        amountOwed: "",
        hasPaid: false,
      },
    ]);
  };

  const handleSubmitForm = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmissionError(null);
    setSavedSessionId(null);
    if (!canSubmit) {
      setSubmissionError("Add at least one guest player to create a session.");
      return;
    }

    if (tubePrice == null || !Number.isFinite(tubePrice)) {
      setSubmissionError("Enter a valid tube price.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await createSession({
        venue,
        courtNumber: Number(courtNumber),
        courtTime: time,
        sessionDate: date,
        courtCost: courtRentalFee,
        courtDuration,
        shuttleType: tubeType.trim() || "Generic",
        tubePrice,
        shuttlesUsed,
        guests: guestPlayers.map(({ name, phoneNumber }) => ({
          name,
          phoneNumber,
        })),
      });

      if ("error" in result) {
        setSubmissionError(result.error);
        return;
      }

      setSavedSessionId(result.sessionId);
      router.replace("/dashboard");
    } catch (error) {
      console.error("Could not submit the session.", error);
      setSubmissionError("Could not save the session. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="md:mx-auto flex-1 max-w-full md:max-w-4/5 mb-6">
        <BackButton title="Back to Dashboard" link="/dashboard" />

        <div className="flex flex-col mb-4">
          <h1 className="text-4xl font-bold">New Session Setup</h1>
          <p>Configure court hire, shuttlecock consumption, and attendance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <form
            id="badminton-form"
            className="md:col-span-2"
            onSubmit={handleSubmitForm}
            onChange={() => setSavedSessionId(null)}
          >
            {submissionError && (
              <p className="mb-4 text-sm text-red-600" role="alert">
                {submissionError}
              </p>
            )}
            {savedSessionId && (
              <p className="mb-4 text-sm text-primary-dark" role="status">
                Session saved successfully.
              </p>
            )}
            <div className="bg-white rounded-xl p-4 mb-4">
              <div className="flex items-center mb-5">
                <div className="bg-primary-light w-10 h-10 flex items-center justify-center rounded-full mr-3">
                  <MapPinned size={20} className="text-primary-dark" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold">Court & Venue</h3>
                  <p className="text-sm">Booking slot and direct court hire</p>
                </div>
              </div>
              <div className="flex flex-column gap-2">
                <div className="w-full">
                  <label className="font-semibold text-xs mb-1" htmlFor="">
                    VENUE <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center mb-2">
                    <MapPin
                      color="#6F7973"
                      className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
                    />
                    <input
                      className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
                      id="venue"
                      type="text"
                      name="venue"
                      autoComplete="venue"
                      required
                      placeholder="Venue"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label className="font-semibold text-xs mb-1" htmlFor="">
                    COURT NUMBER <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center mb-2">
                    <Hash
                      color="#6F7973"
                      className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
                    />
                    <input
                      className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
                      id="courtNumber"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      name="courtNumber"
                      autoComplete="courtNumber"
                      required
                      placeholder="eg.. 1"
                      value={courtNumber}
                      onChange={(e) =>
                        setCourtNumber(e.currentTarget.value.replace(/\D/g, ""))
                      }
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="min-w-0">
                  <label className="font-semibold text-xs mb-1" htmlFor="">
                    DATE <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center md:mb-4">
                    <Calendar
                      color="#6F7973"
                      className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
                    />
                    <input
                      className="box-border w-full min-w-0 py-2.5 pl-10 pr-3 bg-pale rounded"
                      id="date"
                      type="date"
                      name="date"
                      autoComplete="date"
                      required
                      placeholder="Schedule"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <label className="font-semibold text-xs mb-1" htmlFor="">
                    TIME <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center mb-2 md:mb-4">
                    <Clock
                      color="#6F7973"
                      className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
                    />
                    <input
                      className="box-border w-full min-w-0 py-2.5 pl-10 pr-3 bg-pale rounded"
                      id="time"
                      type="time"
                      name="time"
                      autoComplete="time"
                      step={1800}
                      required
                      placeholder="eg. 8.00AM"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <label className="font-semibold text-xs mb-1" htmlFor="">
                COURT RENTAL FEE <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center mb-4">
                <span className="absolute left-3.5 h-5 w-5 text-xs text-gray-400 pointer-events-none">
                  RM
                </span>
                <input
                  className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
                  id="court"
                  type="text"
                  inputMode="decimal"
                  name="court"
                  autoComplete="court"
                  pattern="[0-9]+([.][0-9]{1,2})?"
                  required
                  placeholder="Rental Fee"
                  value={courtPrice}
                  onChange={(e) => {
                    const sanitized = e.currentTarget.value.replace(
                      /[^0-9.]/g,
                      "",
                    );
                    if (sanitized === "") {
                      setCourtPrice("0");
                      return;
                    }

                    const [whole, ...decimalParts] = sanitized.split(".");
                    const normalizedWhole =
                      whole.replace(/^0+(?=\d)/, "") || "0";
                    setCourtPrice(
                      decimalParts.length > 0
                        ? `${normalizedWhole}.${decimalParts.join("").slice(0, 2)}`
                        : normalizedWhole,
                    );
                  }}
                />
              </div>
              <label className="font-semibold text-xs mb-1" htmlFor="">
                DURATION (hr) <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <Hourglass
                  color="#6F7973"
                  className="absolute left-3.5 h-5 w-5 text-gray-400 pointer-events-none"
                />
                <input
                  className="py-2.5 pl-10 pr-3 bg-pale rounded w-full"
                  id="duration"
                  type="number"
                  name="duration"
                  autoComplete="duration"
                  inputMode="decimal"
                  min="0.5"
                  step="0.5"
                  required
                  placeholder="1"
                  value={duration}
                  onChange={(e) => setDuration(e.currentTarget.value)}
                />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 mb-4">
              <div className="flex items-center mb-5">
                <div className="bg-primary-light w-10 h-10 flex items-center justify-center rounded-full mr-3">
                  <Whistle size={20} className="text-primary-dark" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold">Shuttlecock Usage</h3>
                  <p className="text-sm">Feather rate & consumption tracker</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {formInputs.map((formInput) => (
                  <InputType
                    key={formInput.field}
                    {...formInput}
                    value={
                      formInput.field === "tubeType" ? tubeType : tubePriceInput
                    }
                    onChange={(value) => {
                      if (formInput.field === "tubeType") {
                        setTubeType(value);
                      } else {
                        setTubePriceInput(value);
                        const numericPrice = Number(value);
                        setTubePrice(
                          value.trim() !== "" && Number.isFinite(numericPrice)
                            ? numericPrice
                            : undefined,
                        );
                      }
                    }}
                  />
                ))}
              </div>
              <div className="bg-pale rounded p-4 flex items-center justify-between relative select-none">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={shuttlesUsed <= 0}
                  aria-label="Decrease shuttles count"
                  className={`w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer
              `}
                >
                  <Minus className="w-4 h-4 text-[#121927] stroke-3" />
                </button>
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={shuttlesUsed}
                      onChange={(e) => {
                        const onlyDigits = e.target.value.replace(/\D/g, "");
                        const numericValue =
                          onlyDigits === "" ? 0 : Number(onlyDigits);
                        setShuttlesUsed(numericValue);
                      }}
                      style={{
                        width: `${Math.max(1, shuttlesUsed) * 0.75 + 0.5}em`,
                      }}
                      className="w-12 max-w-full text-5xl font-extrabold text-[#121927] bg-transparent text-center px-1 py-0.5 transition-all duration-150"
                    />
                  </div>

                  <span className="text-sm font-bold text-[#054A36] tracking-tight">
                    shuttles opened
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleIncrement}
                  aria-label="Increase shuttles count"
                  className="w-10 h-10 rounded-full bg-[#054A36] hover:bg-[#033B2B] active:bg-[#022D21] shadow-md flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-white stroke-3" />
                </button>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 mb-4">
              <div className="flex items-center mb-5">
                <div className="bg-primary-light w-10 h-10 flex items-center justify-center rounded-full mr-3">
                  <User size={20} className="text-primary-dark" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold">Players</h3>
                  <p className="text-sm">
                    Tap courtside to toggle player share
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {players.map((player) => (
                  <Players
                    key={player.id}
                    {...player}
                    onRemove={() => handleRemovePlayer(player.id)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="flex items-center justify-center bg-pale text-primary-dark w-full h-11 rounded"
                onClick={handleOpenModal}
              >
                <UserPlus className="mr-2" />
                <span className="font-bold">Add Guest Player</span>
              </button>
              {!canSubmit && (
                <p className="mt-2 text-sm text-amber-700">
                  Add at least one guest player to create a session.
                </p>
              )}
            </div>
          </form>
          <div className="md:col-span-1">
            <PriceSplit
              courtDuration={courtDuration}
              courtRentalFee={courtRentalFee}
              shuttles={shuttlesUsed}
              eachShuttlePrice={shuttlePrice}
              numberOfPlayers={badmintonPlayers}
              canSubmit={canSubmit}
              isSubmitting={isSubmitting}
              isSaved={savedSessionId !== null}
            />
          </div>
        </div>
      </section>
      <AddGuest
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddGuest}
      />
    </>
  );
}
