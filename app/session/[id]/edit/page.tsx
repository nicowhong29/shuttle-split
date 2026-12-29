import BackButton from "@/app/_components/BackButton";
import EditSessionFormClient, {
  type EditSessionFormData,
} from "@/app/_components/EditSessionFormClient";
import { hexclaveServerApp } from "@/app/hexclave/server";
import { sql } from "@/app/lib/db";
import { notFound, redirect } from "next/navigation";

export default async function EditSession({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
  ) {
    notFound();
  }

  const user = await hexclaveServerApp.getUser();
  if (!user) {
    redirect("/");
  }

  const sessions = await sql`
    SELECT
      id,
      organizer_id,
      venue_name,
      court_number,
      TO_CHAR(court_time, 'HH24:MI') AS court_time,
      TO_CHAR(session_date, 'YYYY-MM-DD') AS session_date,
      court_cost,
      court_duration,
      shuttle_type,
      tube_price,
      shuttles_used,
      shuttle_cost
    FROM sessions
    WHERE id = ${id}
    LIMIT 1
  `;

  const session = sessions[0];

  if (!session) {
    notFound();
  }

  if (user.id !== session.organizer_id) {
    redirect(`/session/${id}`);
  }

  const players = await sql`
    SELECT id, name, phone_number
    FROM session_participants
    WHERE session_id = ${id}
    ORDER BY amount_owed DESC, name, id
  `;

  const initialSession: EditSessionFormData = {
    id: session.id,
    venue: session.venue_name,
    courtNumber: Number(session.court_number),
    courtTime: session.court_time,
    sessionDate: session.session_date,
    courtCost: Number(session.court_cost),
    courtDuration: Number(session.court_duration),
    shuttleType: session.shuttle_type,
    tubePrice: session.tube_price == null ? null : Number(session.tube_price),
    shuttlesUsed: Number(session.shuttles_used),
    shuttleCost: Number(session.shuttle_cost),
    organizerName: user.displayName?.trim() || "Host",
    participants: players.map((player) => ({
      id: player.id,
      name: player.name,
      phoneNumber: player.phone_number ?? "",
    })),
  };

  return (
    <>
      <section className="md:mx-auto flex-1 max-w-full md:max-w-4/5 mb-6">
        <BackButton title="Back to Dashboard" link="/dashboard" />

        <div className="mb-6 rounded-2xl border border-pale-dark bg-white px-5 py-5 shadow-sm md:px-7">
          <h1 className="mb-2 text-3xl font-bold text-left md:text-4xl">
            Edit Session
          </h1>
          <p className="mb-1 text-sm font-semibold text-primary-dark md:text-base">
            Match #{session.id.slice(0, 8).toUpperCase()}
          </p>
          <p className="text-sm md:text-base mb-2">
            Update court hire, shuttlecock usage, and attendance
          </p>
        </div>
        <EditSessionFormClient session={initialSession} />
      </section>
    </>
  );
}
