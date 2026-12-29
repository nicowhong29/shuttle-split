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
import Players from "./Players";
import { Dispatch, SetStateAction } from "react";
import InputType from "./InputType";

export interface formInputsProps {
  field: "tubeType" | "tubePrice";
  title: string;
  placeholder: string;
  allotment: string;
  amount: string;
  optional: boolean;
}

interface PlayersProps {
  id: number;
  initials: string;
  name: string;
  isHost: boolean;
}

interface SessionFormProps {
  formInputs: formInputsProps[];
  venue: string;
  courtNumber: string;
  date: string;
  time: string;
  courtPrice: string;
  duration: string;
  shuttlesUsed: number;
  savedSessionId: string | null;
  submissionError: string | null;
  tubeType: string;
  tubePriceInput: string;
  players: PlayersProps[];
  canSubmit: boolean;
  setVenue: Dispatch<SetStateAction<string>>;
  setCourtNumber: Dispatch<SetStateAction<string>>;
  setDate: Dispatch<SetStateAction<string>>;
  setTime: Dispatch<SetStateAction<string>>;
  setCourtPrice: Dispatch<SetStateAction<string>>;
  setDuration: Dispatch<SetStateAction<string>>;
  setShuttlesUsed: Dispatch<SetStateAction<number>>;
  handleSubmitForm: (e: React.SubmitEvent<HTMLFormElement>) => Promise<void>;
  setSavedSessionId: Dispatch<SetStateAction<string | null>>;
  setTubeType: Dispatch<SetStateAction<string>>;
  setTubePriceInput: Dispatch<SetStateAction<string>>;
  setTubePrice: Dispatch<SetStateAction<number | undefined>>;
  handleDecrement: () => void;
  handleIncrement: () => void;
  handleRemovePlayer: (playerId: number) => void;
  handleOpenModal: () => void;
}

export default function SessionForm({
  formInputs,
  venue,
  courtNumber,
  date,
  time,
  courtPrice,
  duration,
  shuttlesUsed,
  savedSessionId,
  submissionError,
  tubeType,
  tubePriceInput,
  players,
  canSubmit,
  setVenue,
  setCourtNumber,
  setDate,
  setTime,
  setCourtPrice,
  setDuration,
  setShuttlesUsed,
  handleSubmitForm,
  setSavedSessionId,
  setTubeType,
  setTubePriceInput,
  setTubePrice,
  handleDecrement,
  handleIncrement,
  handleRemovePlayer,
  handleOpenModal,
}: SessionFormProps) {
  return (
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
      <div className="mb-4 rounded-2xl border border-pale-dark bg-white p-5 shadow-sm md:p-6">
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
            <label className="font-semibold text-xs mb-1" htmlFor="venue">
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
            <label className="font-semibold text-xs mb-1" htmlFor="courtNumber">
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
            <label className="font-semibold text-xs mb-1" htmlFor="date">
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
            <label className="font-semibold text-xs mb-1" htmlFor="time">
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
        <label className="font-semibold text-xs mb-1" htmlFor="court">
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
              const sanitized = e.currentTarget.value.replace(/[^0-9.]/g, "");
              if (sanitized === "") {
                setCourtPrice("0");
                return;
              }

              const [whole, ...decimalParts] = sanitized.split(".");
              const normalizedWhole = whole.replace(/^0+(?=\d)/, "") || "0";
              setCourtPrice(
                decimalParts.length > 0
                  ? `${normalizedWhole}.${decimalParts.join("").slice(0, 2)}`
                  : normalizedWhole,
              );
            }}
          />
        </div>
        <label className="font-semibold text-xs mb-1" htmlFor="duration">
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
      <div className="mb-4 rounded-2xl border border-pale-dark bg-white p-5 shadow-sm md:p-6">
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
              value={formInput.field === "tubeType" ? tubeType : tubePriceInput}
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
                id="shuttlesUsed"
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

            <label
              htmlFor="shuttlesUsed"
              className="text-sm font-bold text-[#054A36] tracking-tight"
            >
              shuttles opened
            </label>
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
      <div className="mb-4 rounded-2xl border border-pale-dark bg-white p-5 shadow-sm md:p-6">
        <div className="flex items-center mb-5">
          <div className="bg-primary-light w-10 h-10 flex items-center justify-center rounded-full mr-3">
            <User size={20} className="text-primary-dark" />
          </div>
          <div className="flex flex-col">
            <h3 className="font-bold">Players</h3>
            <p className="text-sm">
              Everyone listed splits the cost equally; remove guests to exclude
              them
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
  );
}
