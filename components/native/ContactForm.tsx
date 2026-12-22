"use client";

import { useId, useState } from "react";
import type { UiStrings } from "@/lib/ui-strings";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE = 2000;

const ENDPOINTS = ["/api/_site/contact", "/api/contact"];

async function postContact(payload: { name: string; email: string; message: string }) {
  let response: Response | null = null;
  for (const endpoint of ENDPOINTS) {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.status !== 404) break;
  }
  return response;
}

export function ContactForm({ t }: { t: UiStrings }) {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const sending = status === "sending";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    let invalid = false;
    if (!EMAIL_RE.test(email.trim())) {
      setEmailError(t.contactInvalidEmail);
      invalid = true;
    } else {
      setEmailError("");
    }
    if (message.trim().length < 2) {
      setMessageError(t.contactMissingMessage);
      invalid = true;
    } else if (message.length > MAX_MESSAGE) {
      setMessageError(t.contactMessageTooLong);
      invalid = true;
    } else {
      setMessageError("");
    }
    if (invalid) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await postContact({ name: name.trim(), email: email.trim(), message: message.trim() });
      if (response && response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const statusText =
    status === "sending"
      ? t.contactSending
      : status === "success"
        ? t.contactSent
        : status === "error"
          ? emailError || messageError || t.contactFailed
          : "";

  return (
    <form className="contact-form" data-shipsite-contact onSubmit={handleSubmit} noValidate>
      <h2>{t.contactFormLabel}</h2>
      <div className="field">
        <label htmlFor={nameId}>{t.contactNameLabel}</label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor={emailId}>{t.contactEmailLabel}</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          value={email}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? `${emailId}-error` : `${emailId}-hint`}
          onChange={(event) => setEmail(event.target.value)}
        />
        {emailError ? (
          <p className="field-error" id={`${emailId}-error`} role="alert">
            {emailError}
          </p>
        ) : (
          <p className="field-hint" id={`${emailId}-hint`}>
            {t.contactEmailHint}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor={messageId}>{t.contactMessageLabel}</label>
        <textarea
          id={messageId}
          name="message"
          required
          maxLength={MAX_MESSAGE}
          placeholder={t.contactMessagePlaceholder}
          value={message}
          aria-invalid={messageError ? true : undefined}
          aria-describedby={messageError ? `${messageId}-error` : undefined}
          onChange={(event) => setMessage(event.target.value)}
        />
        {messageError ? (
          <p className="field-error" id={`${messageId}-error`} role="alert">
            {messageError}
          </p>
        ) : null}
      </div>
      <button className="ss-primary" type="submit" aria-busy={sending ? true : undefined} disabled={sending}>
        {sending ? t.contactSending : t.contactSubmit}
      </button>
      <p
        className="form-status"
        data-shipsite-status
        data-state={status === "idle" ? undefined : status}
        role="status"
        aria-live="polite"
      >
        {statusText}
      </p>
    </form>
  );
}
