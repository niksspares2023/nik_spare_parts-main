import { Resend } from "resend";
import type { CreateEmailOptions, CreateEmailRequestOptions } from "resend";

/**
 * Resend's sandbox sender. It can ONLY deliver to the email address that owns
 * the Resend account — every other recipient is rejected with a 403.
 * Set RESEND_FROM_EMAIL to an address on a verified domain to reach real users.
 */
export const RESEND_SANDBOX_FROM = "onboarding@resend.dev";

const apiKey = process.env.RESEND_API_KEY?.trim();

if (!apiKey) {
  console.warn(
    "[resend] RESEND_API_KEY is missing. Every email will fail to send.",
  );
}

export const resend = new Resend(apiKey ?? "");

export interface SendEmailPayload {
  from?: string;
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  react?: React.ReactElement | React.ReactNode | null;
  replyTo?: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: any;
  [key: string]: any;
}

/** The configured sender, or the sandbox fallback when nothing is set. */
export function getFromAddress() {
  return process.env.RESEND_FROM_EMAIL?.trim() || RESEND_SANDBOX_FROM;
}

function normalizeRecipients(to: string | string[]) {
  const list = Array.isArray(to)
    ? to
    : to.includes(",")
      ? to.split(",")
      : [to];

  return list.map((email) => email.trim()).filter(Boolean);
}

export class ResendSendError extends Error {
  statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "ResendSendError";
    this.statusCode = statusCode;
  }
}

/**
 * Sends an email and throws when Resend rejects it.
 *
 * The Resend SDK resolves with `{ data, error }` instead of throwing, so a bare
 * `await resend.emails.send(...)` inside a try/catch reports success even when
 * nothing was delivered. This helper converts API errors into real exceptions.
 */
export async function sendEmail(
  payload: SendEmailPayload,
  options?: CreateEmailRequestOptions,
) {
  const from = payload.from?.trim() || getFromAddress();
  const recipients = normalizeRecipients(payload.to);

  if (!from) {
    throw new ResendSendError(
      "[resend] No sender configured. Set RESEND_FROM_EMAIL in your environment.",
    );
  }

  if (recipients.length === 0) {
    throw new ResendSendError("[resend] No recipient email address provided.");
  }

  if (from.includes(RESEND_SANDBOX_FROM)) {
    console.warn(
      `[resend] Sending with the sandbox sender "${RESEND_SANDBOX_FROM}". ` +
        "Resend will only deliver to the account owner's address. " +
        "Verify a domain in Resend and set RESEND_FROM_EMAIL to an address on it " +
        "to email real recipients.",
    );
  }

  const { data, error } = await resend.emails.send(
    {
      ...payload,
      from,
      to: recipients.length === 1 ? recipients[0] : recipients,
    } as CreateEmailOptions,
    options,
  );

  if (error) {
    console.error("[resend] send failed", {
      from,
      to: recipients,
      subject: payload.subject,
      error,
    });

    throw new ResendSendError(
      `[resend] ${error.name ?? "send_failed"}: ${error.message}`,
      error.statusCode ?? undefined,
    );
  }

  return data;
}

export default resend;
