"use client";

import { FormEvent, useState } from "react";
import { site, whatsappHref } from "@/lib/site";

export function EnquireForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Hi, I’m ${data.get("name")} from ${data.get("city")}.`,
      `I’m planning a wedding on ${data.get("date")} for about ${data.get("guests")} guests.`,
      `Functions: ${data.get("functions")}. Food: ${data.get("food")}. Setting: ${data.get("setting")}.`,
      "Please share availability, starting per-plate and rent, and a site-visit time at Aamari Kothi.",
    ].join(" ");
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-[#e4d9c8] bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="City" name="city" required />
        <Field label="Wedding date" name="date" type="date" required />
        <Field label="Guest count" name="guests" type="number" required min={50} />
        <label className="grid gap-1 text-sm">
          Food
          <select name="food" className="h-12 rounded-xl border border-[#e4d9c8] bg-[#fbf8f3] px-3" defaultValue="Veg and non-veg">
            <option>Veg only</option>
            <option>Veg and non-veg</option>
            <option>Jain / no onion-garlic</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        Functions
        <input
          name="functions"
          required
          placeholder="Haldi, sangeet, pheras, reception"
          className="h-12 rounded-xl border border-[#e4d9c8] bg-[#fbf8f3] px-3"
        />
      </label>
      <label className="grid gap-1 text-sm">
        Setting
        <select name="setting" className="h-12 rounded-xl border border-[#e4d9c8] bg-[#fbf8f3] px-3" defaultValue="Lawn + hall">
          <option>Lawn</option>
          <option>Indoor hall</option>
          <option>Lawn + hall</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <button type="submit" className="h-12 rounded-full bg-[#1f7a4d] text-sm text-white">
        Send on WhatsApp
      </button>
      <p className="text-sm leading-6 text-[#6d6458]">
        This opens WhatsApp with your details. We reply with spaces and a starting tariff. The quote is locked after a visit — not online. Or call{" "}
        <a className="text-[#8c6a3d]" href={`tel:${site.phoneTel}`}>
          {site.phoneDisplay}
        </a>
        .
      </p>
      {sent ? <p className="text-sm text-[#1f7a4d]">WhatsApp should be open in a new tab. If it did not, use the green button.</p> : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  min?: number;
}) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        className="h-12 rounded-xl border border-[#e4d9c8] bg-[#fbf8f3] px-3"
      />
    </label>
  );
}
