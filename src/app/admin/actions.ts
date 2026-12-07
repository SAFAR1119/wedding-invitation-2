
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { generateInvitationToken } from "@/lib/invitation-token";
import { wedding } from "@/data/wedding";

async function getAuthenticatedAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const userId = data?.claims?.sub;

  if (error || typeof userId !== "string") {
    redirect("/admin/login");
  }

  return {
    supabase,
    userId,
  };
}

export async function createInvitation(formData: FormData) {
  const { supabase, userId } = await getAuthenticatedAdmin();

  const guestName = formData.get("guest_name");
  const salutation = formData.get("salutation");

  // Check whether this is a general invitation without a guest name.
  const withoutName = formData.get("without_name") === "true";

  let safeGuestName: string | null = null;

  // Guest name is mandatory only for personalized invitations.
  if (!withoutName) {
    if (
      typeof guestName !== "string" ||
      !guestName.trim() ||
      guestName.trim().length > 120
    ) {
      redirect("/admin?error=guest_name");
    }

    safeGuestName = guestName.trim();
  }

  const safeSalutation =
    typeof salutation === "string" && salutation.trim()
      ? salutation.trim().slice(0, 40)
      : "প্রিয়";

  // Only accept real event ids, in schedule order, without duplicates.
  const requestedEventIds = new Set(
    formData
      .getAll("event_ids")
      .filter((value): value is string => typeof value === "string")
  );

  const eventIds = wedding.events
    .map((event) => event.id)
    .filter((id) => requestedEventIds.has(id));

  if (eventIds.length === 0) {
    redirect("/admin?error=events");
  }

  // Generate a unique token for every invitation.
  const token = generateInvitationToken();

  const { error } = await supabase
    .from("invitations")
    .insert({
      token,
      guest_name: safeGuestName,
      salutation: safeSalutation,
      event_ids: eventIds,
      created_by: userId,
    });

  if (error) {
    console.error("Invitation creation failed:", error.message);
    redirect("/admin?error=create_failed");
  }

  revalidatePath("/admin");

  redirect("/admin?created=1");
}

export async function deleteInvitation(formData: FormData) {
  const { supabase, userId } = await getAuthenticatedAdmin();

  const invitationId = formData.get("id");

  if (
    typeof invitationId !== "string" ||
    !invitationId.trim()
  ) {
    redirect("/admin?error=delete_failed");
  }

  const { error } = await supabase
    .from("invitations")
    .delete()
    .eq("id", invitationId)
    .eq("created_by", userId);

  if (error) {
    console.error("Invitation deletion failed:", error.message);
    redirect("/admin?error=delete_failed");
  }

  revalidatePath("/admin");
}

export async function logout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/admin/login");
}
