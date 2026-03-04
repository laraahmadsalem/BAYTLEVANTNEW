import React from "react";

export default function Contact() {
  return (
    <main className="page page--narrow">
      <section className="page__hero">
        <h1>Contact Us</h1>
        <p>
          Tell us about your celebration, concept, or campaign. We will follow up with a
          tailored proposal within 48 hours.
        </p>
      </section>
      <section className="contact__form-wrapper">
        <form className="contact__form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@email.com" />
          </label>
          <label>
            Project Type
            <select>
              <option>Wedding or Event</option>
              <option>Brand Campaign</option>
              <option>Content Creation</option>
              <option>Branding</option>
            </select>
          </label>
          <label>
            Tell us more
            <textarea placeholder="Share your vision" rows="4" />
          </label>
          <button type="submit">Send Enquiry</button>
        </form>
      </section>
    </main>
  );
}
