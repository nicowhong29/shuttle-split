"use client";

import { updateSession } from "@/app/actions/sessions";
import useSessionSubmit from "@/app/_components/useSessionSubmit";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import AddGuest from "./AddGuest";
import PriceSplit from "./PriceSplit";
import SessionForm, { type formInputsProps } from "./SessionForm";

export interface GuestPlayer {
  id: number;
  initials: string;
  name: string;
  phoneNumber: string;
  isHost: false;
  amountOwed: string;
  hasPaid: boolean;
}

interface EditParticipant {
  id: number;
  participantId: string | null;
  initials: string;
  name: string;
  phoneNumber: string;
  isHost: boolean;
}

export interface EditSessionFormData {
  id: string;
  venue: string;
  courtNumber: number;
  courtTime: string;
  sessionDate: string;
  courtCost: number;
  courtDuration: number;
  shuttleType: string;
  tubePrice: number | null;
  shuttlesUsed: number;
  shuttleCost: number;
  organizerName: string;
  participants: {
    id: string;
    name: string;
    phoneNumber: string;
  }[];
}

interface EditSessionFormClientProps {
  session: EditSessionFormData;
}

const formInputs: formInputsProps[] = [
  {
    field: "tubeType",
    title: "TUBE GRADE",
    placeholder: "e.g. Yonex AS-30",
    allotment: "pcs / tube",
    amount: "12",
    optional: true,
  },
  {
    field: "tubePrice",
    title: "TUBE PRICE",
    placeholder: "e.g. 40.00",
    allotment: " / shuttle",
    amount: "12",
    optional: false,
  },
];

function getInitials(name: string) {
  const nameParts = name.trim().split(/\s+/);
  return (
    nameParts.length > 1
      ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`
      : name.trim().slice(0, 2)
  ).toUpperCase();
}

export default function EditSessionFormClient({
  session,
}: EditSessionFormClientProps) {
  const router = useRouter();
  const [participants, setParticipants] = useState<EditParticipant[]>(() => {
    const matchedHostIndex = session.participants.findIndex(
      (participant) => participant.name === session.organizerName,
    );
    const hostIndex = matchedHostIndex >= 0 ? matchedHostIndex : 0;

    return session.participants.map((participant, index) => ({
      id: index + 1,
      participantId: participant.id,
      initials: getInitials(participant.name),
      name: participant.name,
      phoneNumber: participant.phoneNumber,
      isHost: index === hostIndex,
    }));
  });
  const nextParticipantId = useRef(participants.length + 1);
  const [venue, setVenue] = useState(session.venue);
  const [courtNumber, setCourtNumber] = useState(String(session.courtNumber));
  const [date, setDate] = useState(session.sessionDate);
  const [time, setTime] = useState(session.courtTime);
  const [courtPrice, setCourtPrice] = useState(session.courtCost.toFixed(2));
  const [duration, setDuration] = useState(String(session.courtDuration));
  const [tubeType, setTubeType] = useState(session.shuttleType);
  const [tubePrice, setTubePrice] = useState<number | undefined>(
    session.tubePrice ?? undefined,
  );
  const [tubePriceInput, setTubePriceInput] = useState(
    session.tubePrice?.toFixed(2) ?? "",
  );
  const [shuttlesUsed, setShuttlesUsed] = useState(session.shuttlesUsed);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const courtDuration = duration === "" ? 0 : Number(duration);
  const courtRentalFee = courtPrice === "" ? 0 : Number(courtPrice);
  const shuttlePrice = tubePrice == null ? 0 : tubePrice / 12;
  const canSubmit = participants.length >= 2;
  const formPlayers = participants.map(({ id, initials, name, isHost }) => ({
    id,
    initials,
    name,
    isHost,
  }));

  const {
    handleSubmitForm,
    isSubmitting,
    savedSessionId,
    setSavedSessionId,
    submissionError,
  } = useSessionSubmit({
    save: updateSession,
    getPayload: () => ({
      sessionId: session.id,
      venue,
      courtNumber: Number(courtNumber),
      courtTime: time,
      sessionDate: date,
      courtCost: courtRentalFee,
      courtDuration,
      shuttleType: tubeType.trim() || "Generic",
      tubePrice: tubePrice ?? 0,
      shuttlesUsed,
      participants: participants.map(
        ({ participantId, name, phoneNumber, isHost }) => ({
          id: participantId,
          name,
          phoneNumber,
          isHost,
        }),
      ),
    }),
    validate: () => {
      if (!canSubmit) {
        return "Add at least one guest player to continue.";
      }
      if (tubePrice == null || !Number.isFinite(tubePrice)) {
        return "Enter the tube price to update the shuttle cost.";
      }
      return null;
    },
    onSuccess: () => router.replace(`/session/${session.id}`),
    errorMessage: "Could not update the session. Please try again.",
    logMessage: "Could not update the session.",
  });

  const handleOpenModal = () => setIsModalOpen(true);

  const handleIncrement = () => {
    setSavedSessionId(null);
    setShuttlesUsed((currentCount) => currentCount + 1);
  };

  const handleDecrement = () => {
    setSavedSessionId(null);
    setShuttlesUsed((currentCount) => Math.max(0, currentCount - 1));
  };

  const handleRemovePlayer = (playerId: number) => {
    setSavedSessionId(null);
    setParticipants((currentParticipants) =>
      currentParticipants.filter((participant) => participant.id !== playerId),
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
    setParticipants((currentParticipants) => [
      ...currentParticipants,
      {
        id: nextParticipantId.current++,
        participantId: null,
        initials: getInitials(name),
        name,
        phoneNumber,
        isHost: false,
      },
    ]);
  };

  return (
    <>
      {session.tubePrice == null && (
        <p className="mb-4 text-sm text-amber-700">
          Saved shuttle cost: RM {session.shuttleCost.toFixed(2)}. The original
          tube price wasn&apos;t stored for this session. Enter it to calculate
          the shuttle cost.
        </p>
      )}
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
          players={formPlayers}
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
            numberOfPlayers={participants.length}
            canSubmit={canSubmit}
            mode="edit"
            isSubmitting={isSubmitting}
            isSaved={savedSessionId !== null}
          />
        </div>
      </div>
      <AddGuest
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddGuest}
      />
    </>
  );
}
