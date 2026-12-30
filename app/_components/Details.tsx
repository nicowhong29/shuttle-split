import { CircleCheck, Dot } from "lucide-react";
import Link from "next/link";

export interface DetailsProps {
  id: string;
  courtNumber?: string;
  venue: string;
  date: string;
  time?: string;
  duration: string;
  courtPrice: string;
  shuttlePrice: string;
  totalPrice: string;
  individualPrice: string;
  playersPaid: string;
  totalPlayers: string;
  numberOfShuttles: string;
  typeOfShuttles: string;
}

export default function Details({
  id,
  courtNumber,
  venue,
  date,
  time,
  duration,
  courtPrice,
  shuttlePrice,
  totalPrice,
  individualPrice,
  playersPaid,
  totalPlayers,
  numberOfShuttles,
  typeOfShuttles,
}: DetailsProps) {
  return (
    <article className="mb-6 overflow-hidden rounded-2xl border border-pale-dark bg-white shadow-sm">
      <div className="p-5 md:p-6">
        <div className="flex flex-col justify-normal border-b border-b-pale-dark pb-4 lg:flex-row lg:justify-between">
          <div className="flex flex-col">
            <div className="mb-2 flex flex-col md:mb-3 lg:flex-row lg:items-center lg:mb-1">
              <div className="mb-2 flex items-center md:mb-2 lg:mb-0">
                {courtNumber && (
                  <span className="bg-pale-dark text-sm px-4 py-1 rounded-lg font-semibold mr-4">
                    Court {courtNumber}
                  </span>
                )}
                <span className="font-bold text-lg mr-1">{venue}</span>
              </div>
              <div className="flex items-center">
                {courtNumber && <Dot className="hidden md:inline-block" />}
                <span className="flex items-center font-semibold">
                  {date}
                  {time && (
                    <>
                      <Dot /> {time}
                    </>
                  )}
                </span>
                <Dot />
                <span className="font-semibold">{duration} hrs</span>
              </div>
            </div>

            <div className="flex items-center mb-2 md:mb-0">
              <span className="text-sm">
                <span className="font-semibold">{totalPlayers} players</span>
              </span>
              <Dot />
              <span className="font-semibold text-sm">
                {numberOfShuttles} Shuttles ({typeOfShuttles}){" "}
              </span>
            </div>
          </div>
          <div className="mt-3 flex justify-between items-end rounded-xl bg-pale px-4 py-3 font-semibold md:min-w-44 md:mt-4 lg:mt-0 lg:flex-col lg:justify-center">
            <span className="text-primary-gray text-xs md:text-sm lg:text-left">
              Court {courtPrice} + Shuttles {shuttlePrice}
            </span>
            <span className="text-xs md:mt-1 md:text-lg md:text-primary-dark">
              Total: {totalPrice}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-pale px-5 py-4 md:px-6">
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <div className="mb-3 flex w-full items-center justify-between md:mb-4 lg:mb-0 lg:w-auto lg:justify-start">
            <div className="mr-4 flex min-w-28 flex-col md:mr-6">
              <span className="font-semibold text-xs">SHARE</span>
              <div>
                <span className="font-bold text-primary-dark text-base md:text-xl">
                  {individualPrice}
                </span>
                <span>/ ea</span>
              </div>
            </div>
            {playersPaid == totalPlayers ? (
              <div className="rounded-full py-1 px-2 bg-primary-light text-sm flex items-center">
                <span className="text-primary font-bold flex items-center">
                  <CircleCheck size={20} className="mr-2" />
                  Settled
                </span>
              </div>
            ) : (
              <div className="rounded-full py-1 px-2 bg-pale-light text-sm flex items-center">
                <span className="text-red-800 font-bold flex items-center">
                  <Dot />
                  {playersPaid}/{totalPlayers} Paid
                </span>
              </div>
            )}
          </div>
          <div className="flex w-full items-center justify-end gap-3 lg:w-auto">
            {playersPaid !== totalPlayers && (
              <Link
                href={`/session/${id}/edit`}
                className="rounded-xl border border-pale-dark bg-white px-5 py-2.5 text-sm font-bold text-dark shadow-sm transition-colors hover:border-primary hover:text-primary-dark"
              >
                Edit
              </Link>
            )}
            <Link
              href={`/session/${id}`}
              className="rounded-xl bg-primary-dark px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
            >
              Receipt
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
