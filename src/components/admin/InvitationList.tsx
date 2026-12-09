
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  Users,
  Link2,
  CalendarDays,
} from "lucide-react";

import { deleteInvitation } from "@/app/admin/actions";
import { wedding } from "@/data/wedding";

export interface InvitationItem {
  id: string;
  token: string;
  guest_name: string | null;
  salutation: string;
  event_ids: string[];
  created_at: string;
}

interface InvitationListProps {
  invitations: InvitationItem[];
  baseUrl: string;
}

// Normalize guest names and ignore empty values or literal "null".
function getGuestName(value: string | null): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const name = value.trim();

  if (!name || name.toLowerCase() === "null") {
    return null;
  }

  return name;
}

/**
 * Copy text on as many phones as possible.
 * Falls back to a hidden textarea when Clipboard API is unavailable.
 */
async function copyText(text: string) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall through to the legacy method.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");

  textarea.style.cssText =
    "position:fixed;top:0;left:-9999px;opacity:0;font-size:16px;";

  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    if (!document.execCommand("copy")) {
      throw new Error("copy command was refused");
    }
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function InvitationList({
  invitations,
  baseUrl,
}: InvitationListProps) {
  const [search, setSearch] = useState("");
  const [copiedToken, setCopiedToken] = useState("");
  const [copyError, setCopyError] = useState("");

  const filteredInvitations = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return invitations;

    return invitations.filter((item) => {
      const guestName =
        getGuestName(item.guest_name) || "General Invitation";

      return `${guestName} ${item.token}`
        .toLowerCase()
        .includes(value);
    });
  }, [invitations, search]);

  async function copyInvitationLink(token: string) {
    const url = `${baseUrl}/i/${token}`;

    try {
      await copyText(url);

      setCopiedToken(token);
      setCopyError("");

      window.setTimeout(() => {
        setCopiedToken((current) =>
          current === token ? "" : current
        );
      }, 2000);
    } catch {
      setCopyError(
        `Unable to copy on this browser. Long-press to copy: ${url}`
      );
    }
  }

  return (
    <div className="invitation-list-wrapper">
      <div className="invitation-list-heading">
        <div>
          <h2>Guest Invitations</h2>
          <p>
            Manage invitations, view event access and share
            personalized or general invitation links.
          </p>
        </div>

        <span className="invitation-count">
          {invitations.length} Total
        </span>
      </div>

      <div className="invitation-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search guest or invitation..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {copyError && (
        <p className="admin-error">{copyError}</p>
      )}

      {filteredInvitations.length > 0 ? (
        <div className="invitation-list">
          {filteredInvitations.map((invitation) => {
            const invitationUrl =
              `${baseUrl}/i/${invitation.token}`;

            // Safely identify personalized or general invitations.
            const guestName = getGuestName(
              invitation.guest_name
            );

            const selectedEvents = wedding.events.filter(
              (event) =>
                invitation.event_ids?.includes(event.id)
            );

            return (
              <div
                key={invitation.id}
                className="invitation-list-item"
              >
                <div className="invitation-guest-icon">
                  <Users size={19} />
                </div>

                <div className="invitation-guest-info">
                  <h3>
                    {guestName || "General Invitation"}
                  </h3>

                  {guestName && (
                    <p>
                      {invitation.salutation || "প্রিয়"}{" "}
                      {guestName}
                    </p>
                  )}

                  {!guestName && (
                    <p>
                      General invitation · No guest name
                    </p>
                  )}

                  <div className="invitation-guest-date">
                    <Link2 size={12} />

                    <span>
                      /i/{invitation.token.slice(0, 12)}...
                    </span>
                  </div>

                  <div className="invitation-event-tags">
                    {selectedEvents.map((event) => (
                      <span key={event.id}>
                        <CalendarDays size={11} />
                        {event.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="invitation-actions">
                  <button
                    type="button"
                    className="invitation-icon-button copy-button"
                    title="Copy invitation link"
                    onClick={() =>
                      copyInvitationLink(invitation.token)
                    }
                  >
                    {copiedToken === invitation.token ? (
                      <Check size={17} />
                    ) : (
                      <Copy size={17} />
                    )}

                    <span>
                      {copiedToken === invitation.token
                        ? "Copied"
                        : "Copy"}
                    </span>
                  </button>

                  <a
                    href={invitationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="invitation-icon-button"
                    title="Open invitation"
                  >
                    <ExternalLink size={17} />
                  </a>

                  <form
                    action={deleteInvitation}
                    onSubmit={(event) => {
                      if (
                        !window.confirm(
                          `Delete the invitation for ${
                            guestName || "General Invitation"
                          }?`
                        )
                      ) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <input
                      type="hidden"
                      name="id"
                      value={invitation.id}
                    />

                    <button
                      type="submit"
                      className="invitation-icon-button delete-button"
                      title="Delete invitation"
                    >
                      <Trash2 size={17} />
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="invitation-empty">
          <div className="invitation-empty-icon">
            <Users size={28} />
          </div>

          <h3>
            {search
              ? "No matching invitations"
              : "No invitations created yet"}
          </h3>

          <p>
            {search
              ? "Try searching with another guest name."
              : "Create your first guest or general invitation above."}
          </p>
        </div>
      )}
    </div>
  );
}
