"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import profile from "@/config/profile";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const subject = encodeURIComponent(String(values.get("subject")));
    const body = encodeURIComponent(
      `From: ${String(values.get("name"))} (${String(values.get("email"))})\n\n${String(values.get("message"))}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input name="name" type="text" placeholder="Your name" autoComplete="name" required minLength={2} />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" type="text" placeholder="What would you like to discuss?" required minLength={3} />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={4} placeholder="Write your message..." required minLength={10} />
      </label>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit">Send message <ArrowUpRight size={16} /></button>
        {submitted && (
          <p className="form-status" role="status">
            Your email app should open with the completed message.
          </p>
        )}
      </div>
      <p className="form-note">This form opens your email app to send the message through Gmail or another mail application.</p>
    </form>
  );
}
