"use server";

import { hexclaveServerApp } from "@/app/hexclave/server";
import { sql } from "@/app/lib/db";
import { revalidatePath } from "next/cache";

interface CreateSessionInput {
  venue: string;
  courtNumber: number;
  courtTime: string;
  sessionDate: string;
  courtCost: number;
  courtDuration: number;
  shuttleType: string;
  tubePrice: number;
  shuttlesUsed: number;
  guests: GuestInput[];
}

interface GuestInput {
  name: string;
  phoneNumber: string;
}

interface UpdateParticipantInput {
  id: string | null;
  name: string;
  phoneNumber: string;
  isHost: boolean;
}

interface UpdateSessionInput {
  sessionId: string;
  venue: string;
  courtNumber: number;
  courtTime: string;
  sessionDate: string;
  courtCost: number;
  courtDuration: number;
  shuttleType: string;
  tubePrice: number;
  shuttlesUsed: number;
  participants: UpdateParticipantInput[];
}

type CreateSessionResult =
  | { sessionId: string; participantCount: number }
  | { error: string };

type UpdateSessionResult =
  | { success: true; sessionId: string; participantCount: number }
  | { error: string };

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isGuestInput(value: unknown): value is GuestInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const guest = value as Record<string, unknown>;
  return (
    typeof guest.name === "string" && typeof guest.phoneNumber === "string"
  );
}

function isCreateSessionInput(value: unknown): value is CreateSessionInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const input = value as Record<string, unknown>;
  return (
    typeof input.venue === "string" &&
    typeof input.courtNumber === "number" &&
    typeof input.courtTime === "string" &&
    typeof input.sessionDate === "string" &&
    typeof input.courtCost === "number" &&
    typeof input.courtDuration === "number" &&
    typeof input.shuttleType === "string" &&
    typeof input.tubePrice === "number" &&
    typeof input.shuttlesUsed === "number" &&
    Array.isArray(input.guests) &&
    input.guests.every(isGuestInput)
  );
}

function isUpdateParticipantInput(
  value: unknown,
): value is UpdateParticipantInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const participant = value as Record<string, unknown>;
  return (
    (participant.id === null ||
      (typeof participant.id === "string" &&
        uuidPattern.test(participant.id))) &&
    typeof participant.name === "string" &&
    typeof participant.phoneNumber === "string" &&
    typeof participant.isHost === "boolean"
  );
}

function isUpdateSessionInput(value: unknown): value is UpdateSessionInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const input = value as Record<string, unknown>;
  return (
    typeof input.sessionId === "string" &&
    typeof input.venue === "string" &&
    typeof input.courtNumber === "number" &&
    typeof input.courtTime === "string" &&
    typeof input.sessionDate === "string" &&
    typeof input.courtCost === "number" &&
    typeof input.courtDuration === "number" &&
    typeof input.shuttleType === "string" &&
    typeof input.tubePrice === "number" &&
    typeof input.shuttlesUsed === "number" &&
    Array.isArray(input.participants) &&
    input.participants.every(isUpdateParticipantInput)
  );
}

function toCents(amount: number) {
  return Math.round(amount * 100);
}

export async function createSession(
  input: unknown,
): Promise<CreateSessionResult> {
  const user = await hexclaveServerApp.getUser();
  if (!user) {
    return { error: "Please sign in before creating a session." };
  }

  if (!isCreateSessionInput(input)) {
    return { error: "The session details are invalid." };
  }

  if (input.guests.length < 1) {
    return { error: "Add at least one guest player to create a session." };
  }

  const venueName = input.venue.trim();
  const shuttleType = input.shuttleType.trim();
  const hostName = user.displayName?.trim() || "Host";
  const guests = input.guests.map((guest) => ({
    name: guest.name.trim(),
    phoneNumber: guest.phoneNumber.trim() || null,
  }));
  const participantNames = [hostName, ...guests.map((guest) => guest.name)];
  const dateIsValid =
    /^\d{4}-\d{2}-\d{2}$/.test(input.sessionDate) &&
    !Number.isNaN(Date.parse(`${input.sessionDate}T00:00:00Z`)) &&
    new Date(`${input.sessionDate}T00:00:00Z`)
      .toISOString()
      .startsWith(input.sessionDate);
  const courtTimeIsValid = /^(?:[01]\d|2[0-3]):(?:00|30)$/.test(
    input.courtTime,
  );

  if (
    !venueName ||
    !Number.isInteger(input.courtNumber) ||
    input.courtNumber < 1 ||
    !courtTimeIsValid ||
    !dateIsValid ||
    !Number.isFinite(input.courtCost) ||
    input.courtCost < 0 ||
    !Number.isFinite(input.courtDuration) ||
    input.courtDuration <= 0 ||
    !Number.isInteger(input.courtDuration * 2) ||
    !shuttleType ||
    !Number.isFinite(input.tubePrice) ||
    input.tubePrice < 0 ||
    !Number.isInteger(input.shuttlesUsed) ||
    input.shuttlesUsed < 0 ||
    participantNames.some((name) => !name || name.length > 255)
  ) {
    return { error: "Check the session details and try again." };
  }

  const courtCostCents = toCents(input.courtCost);
  const tubePriceCents = toCents(input.tubePrice);
  const shuttleCostCents = Math.round(
    (tubePriceCents * input.shuttlesUsed) / 12,
  );
  const totalCostCents = courtCostCents + shuttleCostCents;

  if (
    !Number.isSafeInteger(courtCostCents) ||
    !Number.isSafeInteger(tubePriceCents * input.shuttlesUsed) ||
    !Number.isSafeInteger(totalCostCents)
  ) {
    return { error: "The cost is too large to save." };
  }

  const participants = [{ name: hostName, phoneNumber: null }, ...guests];
  const baseShareCents = Math.floor(totalCostCents / participants.length);
  const extraCentCount = totalCostCents % participants.length;

  if (baseShareCents + (extraCentCount > 0 ? 1 : 0) > 9_999_999_999) {
    return { error: "A player's share is too large to save." };
  }

  const participantRows = participants.map((participant, index) => ({
    name: participant.name,
    amount_owed: (
      (baseShareCents + (index < extraCentCount ? 1 : 0)) /
      100
    ).toFixed(2),
    has_paid: index === 0,
    phone_number: participant.phoneNumber,
  }));

  try {
    const rows = await sql`
      WITH inserted_session AS (
        INSERT INTO sessions (
          organizer_id,
          venue_name,
          court_number,
          court_time,
          session_date,
          court_cost,
          court_duration,
          shuttle_type,
          tube_price,
          shuttles_used,
          shuttle_cost,
          total_cost
        )
        VALUES (
          ${user.id},
          ${venueName},
          ${input.courtNumber},
          ${input.courtTime},
          ${input.sessionDate},
          ${courtCostCents / 100},
          ${input.courtDuration},
          ${shuttleType},
          ${tubePriceCents / 100},
          ${input.shuttlesUsed},
          ${shuttleCostCents / 100},
          ${totalCostCents / 100}
        )
        RETURNING id
      ),
      inserted_participants AS (
        INSERT INTO session_participants (
          session_id,
          name,
          amount_owed,
          has_paid,
          phone_number
        )
        SELECT
          inserted_session.id,
          participant.name,
          participant.amount_owed,
          participant.has_paid,
          participant.phone_number
        FROM inserted_session
        CROSS JOIN jsonb_to_recordset(${JSON.stringify(participantRows)}::jsonb)
          AS participant(
            name text,
            amount_owed numeric,
            has_paid boolean,
            phone_number text
          )
        RETURNING id
      )
      SELECT
        inserted_session.id,
        (SELECT count(*)::integer FROM inserted_participants) AS participant_count
      FROM inserted_session
    `;

    const result = rows[0];
    if (
      typeof result?.id !== "string" ||
      typeof result.participant_count !== "number"
    ) {
      throw new Error("The saved session did not return its expected details.");
    }

    return {
      sessionId: result.id,
      participantCount: result.participant_count,
    };
  } catch (error) {
    console.error("Failed to save session to Neon.", error);
    return { error: "Could not save the session. Please try again." };
  }
}

export async function updateSession(
  input: unknown,
): Promise<UpdateSessionResult> {
  const user = await hexclaveServerApp.getUser();
  if (!user) {
    return { error: "Please sign in before editing a session." };
  }

  if (!isUpdateSessionInput(input) || !uuidPattern.test(input.sessionId)) {
    return { error: "The session details are invalid." };
  }

  if (input.participants.length < 2) {
    return { error: "A session must have at least two players." };
  }
  if (input.participants.filter((participant) => participant.isHost).length !== 1) {
    return { error: "The session must have exactly one host." };
  }

  const participantIds = input.participants
    .map((participant) => participant.id)
    .filter((id): id is string => id !== null);
  if (new Set(participantIds).size !== participantIds.length) {
    return { error: "A player was included more than once." };
  }

  const venueName = input.venue.trim();
  const shuttleType = input.shuttleType.trim();
  const participants = input.participants.map((participant) => ({
    id: participant.id,
    name: participant.name.trim(),
    phoneNumber: participant.phoneNumber.trim() || null,
    isHost: participant.isHost,
  }));
  const sessionDateIsValid =
    /^\d{4}-\d{2}-\d{2}$/.test(input.sessionDate) &&
    !Number.isNaN(Date.parse(`${input.sessionDate}T00:00:00Z`)) &&
    new Date(`${input.sessionDate}T00:00:00Z`)
      .toISOString()
      .startsWith(input.sessionDate);
  const courtTimeIsValid = /^(?:[01]\d|2[0-3]):(?:00|30)$/.test(
    input.courtTime,
  );

  if (
    !venueName ||
    !Number.isInteger(input.courtNumber) ||
    input.courtNumber < 1 ||
    !courtTimeIsValid ||
    !sessionDateIsValid ||
    !Number.isFinite(input.courtCost) ||
    input.courtCost < 0 ||
    !Number.isFinite(input.courtDuration) ||
    input.courtDuration <= 0 ||
    !Number.isInteger(input.courtDuration * 2) ||
    !shuttleType ||
    !Number.isFinite(input.tubePrice) ||
    input.tubePrice < 0 ||
    !Number.isInteger(input.shuttlesUsed) ||
    input.shuttlesUsed < 0 ||
    participants.some(
      (participant) => !participant.name || participant.name.length > 255,
    )
  ) {
    return { error: "Check the session details and try again." };
  }

  const courtCostCents = toCents(input.courtCost);
  const tubePriceCents = toCents(input.tubePrice);
  const shuttleCostCents = Math.round(
    (tubePriceCents * input.shuttlesUsed) / 12,
  );
  const totalCostCents = courtCostCents + shuttleCostCents;

  if (
    !Number.isSafeInteger(courtCostCents) ||
    !Number.isSafeInteger(tubePriceCents * input.shuttlesUsed) ||
    !Number.isSafeInteger(totalCostCents)
  ) {
    return { error: "The cost is too large to save." };
  }

  const baseShareCents = Math.floor(totalCostCents / participants.length);
  const extraCentCount = totalCostCents % participants.length;

  if (baseShareCents + (extraCentCount > 0 ? 1 : 0) > 9_999_999_999) {
    return { error: "A player's share is too large to save." };
  }

  const participantRows = participants.map((participant, index) => ({
    id: participant.id,
    name: participant.name,
    phone_number: participant.phoneNumber,
    is_host: participant.isHost,
    amount_owed: (
      (baseShareCents + (index < extraCentCount ? 1 : 0)) /
      100
    ).toFixed(2),
  }));

  try {
    const rows = await sql`
      WITH input_participants AS (
        SELECT *
        FROM jsonb_to_recordset(${JSON.stringify(participantRows)}::jsonb)
          AS participant(
            id uuid,
            name text,
            phone_number text,
            amount_owed numeric,
            is_host boolean
          )
      ),
      invalid_participant_ids AS (
        SELECT EXISTS (
          SELECT 1
          FROM input_participants AS requested
          WHERE requested.id IS NOT NULL
            AND NOT EXISTS (
              SELECT 1
              FROM session_participants AS existing
              WHERE existing.id = requested.id
                AND existing.session_id = ${input.sessionId}
            )
        ) AS has_invalid_ids
      ),
      owned_session AS (
        SELECT id
        FROM sessions
        WHERE id = ${input.sessionId}
          AND organizer_id = ${user.id}
        FOR UPDATE
      ),
      updated_session AS (
        UPDATE sessions
        SET
          venue_name = ${venueName},
          court_number = ${input.courtNumber},
          court_time = ${input.courtTime},
          session_date = ${input.sessionDate},
          court_cost = ${courtCostCents / 100},
          court_duration = ${input.courtDuration},
          shuttle_type = ${shuttleType},
          tube_price = ${tubePriceCents / 100},
          shuttles_used = ${input.shuttlesUsed},
          shuttle_cost = ${shuttleCostCents / 100},
          total_cost = ${totalCostCents / 100}
        WHERE id IN (SELECT id FROM owned_session)
          AND NOT (
            SELECT has_invalid_ids
            FROM invalid_participant_ids
          )
        RETURNING id
      ),
      updated_participants AS (
        UPDATE session_participants AS existing
        SET
          name = requested.name,
          phone_number = requested.phone_number,
          has_paid = CASE
            WHEN requested.is_host THEN true
            WHEN existing.amount_owed IS DISTINCT FROM requested.amount_owed
              THEN false
            ELSE existing.has_paid
          END,
          amount_owed = requested.amount_owed
        FROM input_participants AS requested
        CROSS JOIN updated_session
        WHERE existing.id = requested.id
          AND existing.session_id = updated_session.id
        RETURNING existing.id
      ),
      inserted_participants AS (
        INSERT INTO session_participants (
          session_id,
          name,
          amount_owed,
          has_paid,
          phone_number
        )
        SELECT
          updated_session.id,
          requested.name,
          requested.amount_owed,
          requested.is_host,
          requested.phone_number
        FROM input_participants AS requested
        CROSS JOIN updated_session
        WHERE requested.id IS NULL
        RETURNING id
      ),
      deleted_participants AS (
        DELETE FROM session_participants AS existing
        USING updated_session
        WHERE existing.session_id = updated_session.id
          AND NOT EXISTS (
            SELECT 1
            FROM input_participants AS requested
            WHERE requested.id = existing.id
          )
        RETURNING existing.id
      )
      SELECT
        (SELECT count(*)::integer FROM updated_session) AS session_count,
        (
          SELECT has_invalid_ids
          FROM invalid_participant_ids
        ) AS has_invalid_ids,
        (
          (SELECT count(*) FROM updated_participants) +
          (SELECT count(*) FROM inserted_participants)
        )::integer AS participant_count
    `;

    const result = rows[0];
    if (result?.has_invalid_ids === true) {
      return {
        error:
          "One or more players no longer belong to this session. Refresh and try again.",
      };
    }

    if (
      result?.session_count !== 1 ||
      typeof result.participant_count !== "number"
    ) {
      return { error: "Could not find that session to update." };
    }

    revalidatePath(`/session/${input.sessionId}`);
    revalidatePath(`/session/${input.sessionId}/edit`);
    revalidatePath("/dashboard");

    return {
      success: true,
      sessionId: input.sessionId,
      participantCount: result.participant_count,
    };
  } catch (error) {
    console.error("Failed to update session in Neon.", error);
    return { error: "Could not update the session. Please try again." };
  }
}

export async function setParticipantPaid(
  sessionId: string,
  participantId: string,
  hasPaid: boolean,
): Promise<{ success: true; hasPaid: boolean } | { error: string }> {
  const user = await hexclaveServerApp.getUser();
  if (!user) {
    return { error: "Please sign in to update payment status." };
  }

  if (
    !uuidPattern.test(sessionId) ||
    !uuidPattern.test(participantId) ||
    typeof hasPaid !== "boolean"
  ) {
    return { error: "The session or participant details are invalid." };
  }

  try {
    const updatedParticipants = await sql`
      UPDATE session_participants AS participant
      SET has_paid = ${hasPaid}
      FROM sessions AS session
      WHERE participant.id = ${participantId}
        AND participant.session_id = session.id
        AND session.id = ${sessionId}
        AND session.organizer_id = ${user.id}
      RETURNING participant.id
    `;

    if (updatedParticipants.length === 0) {
      return { error: "Could not find that participant in your session." };
    }

    revalidatePath(`/session/${sessionId}`);
    revalidatePath("/dashboard");
    return { success: true, hasPaid };
  } catch (error) {
    console.error("Failed to update participant payment status.", error);
    return { error: "Could not update payment status. Please try again." };
  }
}
