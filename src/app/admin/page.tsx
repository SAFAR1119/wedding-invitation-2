
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  Heart,
  Users,
  CalendarDays,
  Plus,
  LogOut,
  Check,
  ShieldCheck,
  MapPin,
  Clock,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { wedding } from "@/data/wedding";
import { getSiteUrl } from "@/lib/site-url";

import {
  createInvitation,
  logout,
} from "./actions";

import InvitationList, {
  type InvitationItem,
} from "@/components/admin/InvitationList";

interface AdminPageProps {
  searchParams: Promise<{
    created?: string;
    error?: string;
  }>;
}

export const instant = false;


export default async function AdminDashboard({
  searchParams,
}: AdminPageProps) {
  // Render at request time: Supabase's getClaims() reads the clock
  // (token expiry), which Cache Components forbids during prerender.
  await connection();

  const supabase = await createClient();

  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    redirect("/admin/login");
  }

  // getClaims() above has verified who this is (refreshing the session if
  // needed). A Server Component can't save a refreshed token to the cookie,
  // so querying with the cookie session can still send the old, expired JWT
  // ("PGRST303 JWT expired"). Query on the server instead, limited to the
  // verified user's own invitations.
  const { data, error } = await createAdminClient()
    .from("invitations")
    .select(
      "id, token, guest_name, salutation, event_ids, created_at"
    )
    .eq("created_by", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(
      "[ADMIN] Loading invitations failed:",
      error.code,
      error.message,
      error.hint ?? ""
    );
  }

  const invitations = (data ?? []) as InvitationItem[];

  const params = await searchParams;

  // Guest links follow the deployed domain automatically.
  const siteUrl = await getSiteUrl();

  const adminEmail =
    typeof claimsData?.claims.email === "string"
      ? claimsData.claims.email
      : "Administrator";

  return (
    <main className="admin-dashboard">
      <div className="admin-dashboard-container">

        {/* HEADER */}

        <header className="admin-dashboard-header">
          <div className="admin-dashboard-brand">
            <div className="admin-dashboard-logo">
              M <Heart size={14} fill="currentColor" /> S
            </div>

            <div>
              <h1>Wedding Manager</h1>
              <p>INVITATION ADMINISTRATION</p>
            </div>
          </div>

          <div className="admin-user-area">
            <div className="admin-user-info">
              <ShieldCheck size={17} />
              <span>{adminEmail}</span>
            </div>

            <form action={logout}>
              <button
                type="submit"
                className="admin-logout-button"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </header>

        {/* PAGE TITLE + STATISTICS */}

        <section className="admin-overview">
          <div className="admin-welcome">
            <p className="admin-section-eyebrow">
              YOUR WEDDING, BEAUTIFULLY ORGANIZED
            </p>

            <h2>
              Invitation <span>Dashboard</span>
            </h2>

            <p>
              Create personalized invitations and choose
              which celebrations each guest can attend.
            </p>
          </div>

          <div className="admin-stat-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon">
                <Users size={18} />
              </div>

              <div>
                <span>Invitations</span>
                <h3>{invitations.length}</h3>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon">
                <CalendarDays size={18} />
              </div>

              <div>
                <span>Events</span>
                <h3>{String(wedding.events.length).padStart(2, "0")}</h3>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon">
                <Heart size={18} />
              </div>

              <div>
                <span>Couple</span>
                <h3 className="admin-stat-text">Mahbuba &amp; Shah Jahan</h3>
              </div>
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS */}

        {params.created && (
          <div className="admin-success">
            <ShieldCheck size={18} />
            Invitation successfully created!
            You can now copy and share its unique link.
          </div>
        )}

        {params.error && (
          <div className="admin-error">
            {params.error === "guest_name"
              ? "Please enter a valid guest or family name."
              : params.error === "events"
                ? "Please select at least one wedding event."
                : params.error === "delete_failed"
                  ? "Unable to delete the invitation."
                  : "Something went wrong. Please check your details and try again."}
          </div>
        )}

        {error && (
          <div className="admin-error">
            <span>
              Unable to load invitations.
              Please check your Supabase connection and permissions.
              <br />
              <small>
                Reason: {error.message}
                {error.code ? ` (code ${error.code})` : ""}
              </small>
            </span>
          </div>
        )}

        {/* WORKSPACE: CREATE FORM (LEFT) + GUEST LIST (RIGHT) */}

        <div className="admin-workspace">
          <aside className="admin-create-card">
            <div className="admin-card-heading">
              <div className="admin-card-heading-icon">
                <Plus size={18} />
              </div>

              <div>
                <h2>New Invitation</h2>
                <p>
                  Add a guest and choose their events.
                </p>
              </div>
            </div>

            <form
              action={createInvitation}
              className="admin-create-form"
            >
              <div className="admin-form-field">
                <label htmlFor="guest_name">
                  Guest / Invitation Card Name
                </label>

                <input
                  id="guest_name"
                  name="guest_name"
                  type="text"
                  placeholder="e.g. Ariyan and his family"
                  maxLength={120}
                />

                <small>
                  This name will appear on the invitation envelope.
                </small>
              </div>

              <div className="admin-form-field">
                <label htmlFor="salutation">
                  Greeting
                </label>

                <input
                  id="salutation"
                  name="salutation"
                  type="text"
                  defaultValue="প্রিয়"
                  maxLength={40}
                  placeholder="প্রিয়"
                />

                <div className="admin-form-field">
                 <label htmlFor="without_name">
                   <input
                     id="without_name"
                     name="without_name"
                     type="checkbox"
                     value="true"
                   />
                   Create invitation without guest name
                 </label>

                <small>
                  Create a general invitation link that can be shared with anyone.
               </small>
              </div>

                <small>
                  Bengali or English greeting.
                </small>
              </div>

              {/* EVENT SELECTION */}

              <fieldset className="event-selection">
                <legend className="event-selection-heading">
                  <span>Events</span>
                  <span className="event-selection-count">
                    {wedding.events.length} available
                  </span>
                </legend>

                <div className="event-selection-grid">
                  {wedding.events.map((event) => (
                    <label
                      key={event.id}
                      className="event-selection-option"
                      htmlFor={`event-${event.id}`}
                    >
                      <input
                        type="checkbox"
                        id={`event-${event.id}`}
                        name="event_ids"
                        value={event.id}
                        defaultChecked
                      />

                      <span className="event-checkbox-design">
                        <Check size={12} strokeWidth={3} />
                      </span>

                      <span className="event-selection-info">
                        <span className="event-selection-title">
                          <strong>{event.title}</strong>
                          <small>{event.bengaliTitle}</small>
                        </span>

                        <span className="event-selection-meta">
                          <span>
                            <CalendarDays size={11} />
                            {event.date}
                          </span>
                          <span>
                            <Clock size={11} />
                            {event.time}
                          </span>
                          <span>
                            <MapPin size={11} />
                            {event.venue}
                          </span>
                        </span>
                      </span>
                    </label>
                  ))}
                </div>

                <p className="event-selection-help">
                  All events are selected by default. Uncheck
                  any that should not appear on this invitation.
                </p>
              </fieldset>

              <button
                type="submit"
                className="admin-primary-button create-invitation-button"
              >
                <Plus size={18} />
                Create Invitation
              </button>
            </form>

            <div className="admin-create-note">
              <ShieldCheck size={15} />
              Each guest receives a unique link showing
              only their selected events.
            </div>
          </aside>

          {/* INVITATION LIST */}

          <InvitationList
            invitations={invitations}
            baseUrl={siteUrl}
          />
        </div>

        {/* FOOTER */}

        <footer className="admin-dashboard-footer">
          <span>MADE WITH LOVE</span>
          <Heart size={13} fill="currentColor" />
          <span>MAH BUBA & SHAH JAHAN</span>
        </footer>

      </div>
    </main>
  );
}
