
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import InviteExperience from "@/components/invitation/InviteExperience";
import { createAdminClient } from "@/lib/supabase/admin";
import { isValidInvitationToken } from "@/lib/invitation-token";
import { wedding } from "@/data/wedding";

// This route needs request-time guest data.
export const instant = false;

interface InvitationPageProps {
  params: Promise<{
    token: string;
  }>;
}

const { short } = wedding.couple;

export const metadata: Metadata = {
  title: `${short.groom.bn} ও ${short.bride.bn} · শুভ বিবাহ`,
  description: `${short.groom.en} & ${short.bride.en} — Wedding Invitation`,
  robots: { index: false, follow: false },
};

export default async function InvitationPage({
  params,
}: InvitationPageProps) {
  const { token } = await params;

  // Validate guest token.
  if (!isValidInvitationToken(token)) {
    notFound();
  }

  const supabase = createAdminClient();

  const { data: invitation, error } = await supabase
    .from("invitations")
    .select("id, guest_name, salutation, event_ids")
    .eq("token", token)
    .maybeSingle();

  if (error) {
    console.error("Invitation lookup failed:", error.message);
    throw new Error("Unable to load wedding invitation.");
  }

  if (!invitation) {
    notFound();
  }

  // Normalize guest name.
  // Handles actual NULL, empty strings and literal "null".
  const rawGuestName = invitation.guest_name;

  const guestName =
    typeof rawGuestName === "string" &&
    rawGuestName.trim() !== "" &&
    rawGuestName.trim().toLowerCase() !== "null"
      ? rawGuestName.trim()
      : "";

  // Only show the salutation when a real guest name exists.
  const salutation = guestName
    ? (
        typeof invitation.salutation === "string" &&
        invitation.salutation.trim()
          ? invitation.salutation.trim()
          : "প্রিয়"
      )
    : "";

  // Only the events selected by the admin, in schedule order.
  const storedEventIds = Array.isArray(invitation.event_ids)
    ? invitation.event_ids.filter(
        (id): id is string => typeof id === "string"
      )
    : [];

  const selectedEvents = wedding.events
    .filter((event) => storedEventIds.includes(event.id))
    .sort((a, b) => a.startAt.localeCompare(b.startAt));

  if (selectedEvents.length === 0) {
    notFound();
  }

  // Previous RSVP answers (if the rsvps table exists yet).
  const rsvps: Record<string, boolean> = {};

  const { data: rsvpRows, error: rsvpError } = await supabase
    .from("rsvps")
    .select("event_id, attending")
    .eq("invitation_id", invitation.id);

  if (rsvpError) {
    console.warn("RSVP lookup skipped:", rsvpError.message);
  } else {
    for (const row of rsvpRows ?? []) {
      rsvps[row.event_id as string] = Boolean(row.attending);
    }
  }

  return (
    <InviteExperience
      token={token}
      guestName={guestName}
      salutation={salutation}
      events={selectedEvents}
      rsvps={rsvps}
    />
  );
}
