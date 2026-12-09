"use client";

import { useState, type FormEvent } from "react";
import { cuiNotice, environments, roles } from "@/content/content";

type Kind = "design-partner" | "contact";

export function InquiryForm({ kind, presetRole = "" }: { kind: Kind; presetRole?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, kind }),
    });
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(body.error ?? "The form could not be sent.");
      return;
    }
    setStatus("sent");
    setMessage("Received. We will reply within two business days.");
    form.reset();
  }

  if (status === "sent") {
    return <p className="border border-[var(--line)] bg-[var(--raise)] p-5">{message}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <p className="text-sm text-[var(--muted)]">{cuiNotice}</p>
      <label className="block text-sm">
        Name
        <input required name="name" autoComplete="name" className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
      </label>
      <label className="block text-sm">
        Work email
        <input required type="email" name="email" autoComplete="email" className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
      </label>
      {kind === "design-partner" ? (
        <>
          <label className="block text-sm">
            Organization
            <input required name="organization" className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
          </label>
          <label className="block text-sm">
            Role
            <select required name="role" defaultValue="" className="mt-1 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
              <option value="" disabled>
                Select
              </option>
              {roles.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            Environment
            <select required name="environment" defaultValue="" className="mt-1 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
              <option value="" disabled>
                Select
              </option>
              {environments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            Short description
            <textarea name="description" maxLength={500} rows={4} className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
          </label>
        </>
      ) : (
        <>
          <label className="block text-sm">
            Role, if this is an application
            <input name="role" defaultValue={presetRole} className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
          </label>
          <label className="block text-sm">
            Message
            <textarea required name="message" rows={5} className="mt-1 w-full border border-[var(--line)] bg-transparent px-3 py-2" />
          </label>
        </>
      )}
      <label className="hidden" aria-hidden="true">
        Company website
        <input name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input required type="checkbox" name="consent" className="mt-1" />
        <span>I agree to the privacy policy and I am not sending classified, CUI, or export-controlled data.</span>
      </label>
      {status === "error" ? <p className="text-sm text-[#e7b3a2]">{message}</p> : null}
      <button type="submit" disabled={status === "sending"} className="bg-[var(--accent)] px-4 py-3 text-sm font-medium text-[var(--accent-ink)]">
        {status === "sending" ? "Sending" : kind === "design-partner" ? "Submit application" : "Send"}
      </button>
    </form>
  );
}
