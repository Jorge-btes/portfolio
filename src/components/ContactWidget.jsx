"use client";

import { profile } from "@/lib/profile";

export default function ContactWidget() {
  function handleSubmit(event) {
    event.preventDefault();
    const subscriberEmail = new FormData(event.currentTarget).get("email");
    const subject = encodeURIComponent("Portfolio updates");
    const body = encodeURIComponent(`Please add me to the portfolio updates list.\n\nEmail address: ${subscriberEmail}`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="home-card" aria-labelledby="contact-heading">
      <h2 className="home-card-title">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 5h16v14H4z" />
          <path d="m4 7 8 6 8-6" />
        </svg>
        <span id="contact-heading">Stay up to date</span>
      </h2>
      <p className="home-card-description">Get notified when I publish something new, and unsubscribe at any time.</p>
      <form className="home-signup" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="updates-email">Email address</label>
        <input id="updates-email" name="email" type="email" placeholder="Email address" required />
        <button type="submit">Join</button>
      </form>
    </section>
  );
}
