import React from "react";
import Accordion from "../components/Accordion.jsx";

const faqItems = [
  {
    title: "How far in advance should we book?",
    content:
      "We recommend 4-6 weeks for brand projects and 3-6 months for weddings and events.",
  },
  {
    title: "Do you travel?",
    content: "Yes. We are based in the Levant and travel across the region and beyond.",
  },
  {
    title: "What is your creative approach?",
    content:
      "We focus on heritage-led storytelling, thoughtful styling, and documentary intimacy.",
  },
  {
    title: "Can you help with styling?",
    content:
      "Absolutely. We provide moodboards, set styling guidance, and prop sourcing support.",
  },
];

export default function FAQs() {
  return (
    <main className="page page--narrow">
      <section className="page__hero">
        <h1>Frequently Asked Questions</h1>
        <p>
          If you do not see your question here, send us a note and we will reply within
          two business days.
        </p>
      </section>
      <section className="faq__grid">
        {faqItems.map((item) => (
          <Accordion key={item.title} title={item.title} content={item.content} />
        ))}
      </section>
    </main>
  );
}
