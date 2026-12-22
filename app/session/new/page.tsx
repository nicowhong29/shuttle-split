"use client";

import AddGuest from "@/app/_components/AddGuest";
import BackButton from "@/app/_components/BackButton";
import PriceSplit from "@/app/_components/PriceSplit";
import { createSession } from "@/app/actions/sessions";
import { useUser } from "@hexclave/next";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SessionForm, { formInputsProps } from "@/app/_components/SessionForm";
import { GuestPlayer } from "@/app/_components/EditSessionFormClient";
import useSessionSubmit from "@/app/_components/useSessionSubmit";

const formInputs: formInputsProps[] = [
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
  const shuttlePrice = tubePrice == null ? 0 : tubePrice / 12;
  const {
    handleSubmitForm,
    isSubmitting,
    savedSessionId,
    setSavedSessionId,
    submissionError,
  } = useSessionSubmit({
    save: createSession,
    getPayload: () => ({
      venue,
      courtNumber: Number(courtNumber),
      courtTime: time,
      sessionDate: date,
      courtCost: courtRentalFee,
      courtDuration,
      shuttleType: tubeType.trim() || "Generic",
      tubePrice: tubePrice ?? 0,
      shuttlesUsed,
      guests: guestPlayers.map(({ name, phoneNumber }) => ({
        name,
        phoneNumber,
      })),
    }),
    validate: () => {
      if (!canSubmit) {
        return "Add at least one guest player to create a session.";
      }
      if (tubePrice == null || !Number.isFinite(tubePrice)) {
        return "Enter a valid tube price.";
      }
      return null;
    },
    onSuccess: () => router.replace("/dashboard"),
    errorMessage: "Could not save the session. Please try again.",
    logMessage: "Could not submit the session.",
  });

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

  return (
    <>
      <section className="md:mx-auto flex-1 max-w-full md:max-w-4/5 mb-6">
        <BackButton title="Back to Dashboard" link="/dashboard" />

        <div className="flex flex-col mb-4">
          <h1 className="text-4xl font-bold">New Session Setup</h1>
          <p>Configure court hire, shuttlecock consumption, and attendance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SessionForm
            formInputs={formInputs}
            venue={venue}
            courtNumber={courtNumber}
            date={date}
            time={time}
            courtPrice={courtPrice}
            duration={duration}
            shuttlesUsed={shuttlesUsed}
            savedSessionId={savedSessionId}
            submissionError={submissionError}
            tubeType={tubeType}
            tubePriceInput={tubePriceInput}
            players={players}
            canSubmit={canSubmit}
            setVenue={setVenue}
            setCourtNumber={setCourtNumber}
            setDate={setDate}
            setTime={setTime}
            setCourtPrice={setCourtPrice}
            setDuration={setDuration}
            setShuttlesUsed={setShuttlesUsed}
            handleSubmitForm={handleSubmitForm}
            setSavedSessionId={setSavedSessionId}
            setTubeType={setTubeType}
            setTubePriceInput={setTubePriceInput}
            setTubePrice={setTubePrice}
            handleDecrement={handleDecrement}
            handleIncrement={handleIncrement}
            handleRemovePlayer={handleRemovePlayer}
            handleOpenModal={handleOpenModal}
          />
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
