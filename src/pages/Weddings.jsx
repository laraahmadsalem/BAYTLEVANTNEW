import React from "react";
import Accordion from "../components/Accordion.jsx";

const serviceGroups = [
  {
    title: "Content Creation",
    items: [
      {
        title: "Package Snapshot",
        content:
          "Curated storytelling sessions with concept boards, shot lists, and refined edits.",
      },
      {
        title: "Perfect for",
        content:
          "Engagements, bridal launches, and pre-wedding editorial moments.",
      },
      {
        title: "Deliverables",
        content:
          "10-20 edited images, 2 short reels, and a seasonal content calendar.",
      },
    ],
  },
  {
    title: "Photography",
    items: [
      {
        title: "Package Snapshot",
        content:
          "Intimate portraiture and documentary coverage rooted in honest moments.",
      },
      {
        title: "Perfect for",
        content:
          "Weddings, engagements, and cultural gatherings that deserve to be remembered.",
      },
      {
        title: "Deliverables",
        content:
          "Full gallery, handcrafted album guidance, and archival storage.",
      },
    ],
  },
  {
    title: "Other Events",
    items: [
      {
        title: "Package Snapshot",
        content:
          "Coverage for milestone celebrations, cultural gatherings, and family events.",
      },
      {
        title: "Perfect for",
        content:
          "Anniversaries, henna nights, and multi-day celebrations.",
      },
      {
        title: "Deliverables",
        content:
          "Event gallery, highlight reel, and extended family portraits.",
      },
    ],
  },
];

export default function Weddings() {
  return (
    <main className="page">
      <section className="page__hero">
        <h1>Weddings &amp; Events</h1>
        <p>
          From intimate ceremonies to multi-day celebrations, we document every moment
          with warmth and reverence. We blend cinematic storytelling with documentary
          intimacy so your legacy lives on.
        </p>
      </section>
      <section className="cards">
        {serviceGroups.map((group) => (
          <div key={group.title} className="card">
            <div className="card__image" aria-hidden="true"></div>
            <h3>{group.title}</h3>
            <div className="card__accordion">
              {group.items.map((item) => (
                <Accordion key={item.title} title={item.title} content={item.content} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
