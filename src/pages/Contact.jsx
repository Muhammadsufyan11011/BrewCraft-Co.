import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container contact-page">
      <header className="page-head">
        <h1>Contact us</h1>
        <p className="page-head__lead">
          Questions about orders, subscriptions, or wholesale? Send a message — we read every note (demo: form does not email).
        </p>
      </header>

      <div className="contact-grid">
        <section className="contact-panel" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="contact-panel__title">
            Message
          </h2>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="row">
              <div className="field">
                <label className="label" htmlFor="c-name">
                  Name
                </label>
                <input id="c-name" className="input" required autoComplete="name" />
              </div>
              <div className="field">
                <label className="label" htmlFor="c-email">
                  Email
                </label>
                <input id="c-email" type="email" className="input" required autoComplete="email" />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="c-subject">
                Subject
              </label>
              <input id="c-subject" className="input" required placeholder="Order, subscription, press…" />
            </div>
            <div className="field">
              <label className="label" htmlFor="c-msg">
                Message
              </label>
              <textarea id="c-msg" className="input" rows={6} required placeholder="How can we help?" />
            </div>
            <button type="submit" className="btn btn--gold btn--block">
              Send message
            </button>
            {sent ? (
              <p className="form-success" role="status">
                Thanks — this is a demo, so nothing was sent. Add a backend or mail service to go live.
              </p>
            ) : null}
          </form>
        </section>

        <aside className="contact-panel contact-panel--aside" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title" className="contact-panel__title">
            Roastery &amp; hours
          </h2>
          <dl className="contact-dl">
            <div>
              <dt>Address</dt>
              <dd>
                1 Roastery Lane
                <br />
                London SW1A 1AA
                <br />
                United Kingdom
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:hello@brewcraft.co">hello@brewcraft.co</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+442012345678">+44 20 1234 5678</a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                Mon–Fri 9:00–17:30
                <br />
                Sat 10:00–14:00
                <br />
                Sun closed
              </dd>
            </div>
          </dl>
          <p className="muted small">
            Prefer the quick hello? You can still join the newsletter on the{' '}
            <Link to="/">home page</Link>.
          </p>
        </aside>
      </div>
    </div>
  );
}
