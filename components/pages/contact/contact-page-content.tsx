"use client";

import { submitToFormspree } from "@/lib/formspree";
import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

export function ContactPageContent() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const order = String(formData.get("order") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !contact || !message) {
      toast.error("Please fill in your name, contact details, and message.");
      return;
    }

    setSubmitting(true);

    try {
      await submitToFormspree({
        name,
        contact,
        ...(order ? { order } : {}),
        message,
      });
      toast.success("Message sent — we will be in touch soon.");
      form.reset();
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Please try again later.";
      toast.error(description);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-daura-cream">
      <section className="mx-auto grid max-w-[1100px] gap-10 px-4 py-12 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <div>
          <h1 className="font-serif text-4xl text-daura-burgundy md:text-5xl">
            Talk to us
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-daura-muted">
            Ask about sizing, delivery or an order you have placed.
          </p>
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="font-serif text-lg text-daura-charcoal">
                WhatsApp
              </dt>
              <dd className="mt-1 text-daura-muted">{CONTACT.whatsapp}</dd>
            </div>
            <div>
              <dt className="font-serif text-lg text-daura-charcoal">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-daura-muted hover:text-daura-burgundy"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg text-daura-charcoal">
                Instagram
              </dt>
              <dd className="mt-1 text-daura-muted">{CONTACT.instagram}</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-4 -z-10 rounded-sm bg-daura-tan/35 md:-inset-6"
            aria-hidden
          />
          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-sm bg-white/90 p-6 shadow-sm backdrop-blur-sm md:p-8"
          >
            <Field label="Your name" name="name" />
            <Field label="Email or phone" name="contact" type="text" />
            <Field
              label="Order number, if you have one"
              name="order"
              optional
            />
            <div>
              <label
                htmlFor="message"
                className="text-sm text-daura-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-2 w-full resize-none border-0 border-b border-daura-border bg-transparent py-2 text-daura-charcoal outline-none focus:border-daura-burgundy"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-daura-burgundy py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto sm:min-w-[180px]"
            >
              {submitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  optional,
}: {
  label: string;
  name: string;
  type?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm text-daura-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={!optional}
        className={cn(
          "mt-2 w-full border-0 border-b border-daura-border bg-transparent py-2 text-daura-charcoal outline-none focus:border-daura-burgundy",
        )}
      />
    </div>
  );
}