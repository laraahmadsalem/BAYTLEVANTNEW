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
        content: "Artisans, culinary founders, and heritage brands launching collections.",
      },
      {
        title: "Deliverables",
        content: "10-20 edited images, 2 short reels, and a seasonal content calendar.",
      },
    ],
  },
  {
    title: "Photography",
    items: [
      {
        title: "Package Snapshot",
        content:
          "Editorial and lifestyle photography that highlights texture, craft, and mood.",
      },
      {
        title: "Perfect for",
        content:
          "Menus, product launches, hospitality, and cultural experiences.",
      },
      {
        title: "Deliverables",
        content:
          "Full gallery, web-optimized exports, and asset naming support.",
      },
    ],
  },
  {
    title: "Campaign Management",
    items: [
      {
        title: "Package Snapshot",
        content:
          "End-to-end launch campaigns with moodboards, production, and rollout strategy.",
      },
      {
        title: "Perfect for",
        content: "Brands planning seasonal drops, partnerships, or rebrands.",
      },
      {
        title: "Deliverables",
        content:
          "Campaign creative kit, rollout schedule, and performance-ready assets.",
      },
    ],
  },
  {
    title: "Branding",
    items: [
      {
        title: "Package Snapshot",
        content: "Visual identity refinement paired with narrative-led art direction.",
      },
      {
        title: "Perfect for",
        content: "New ventures looking to establish tone, palette, and story.",
      },
      {
        title: "Deliverables",
        content: "Brand guidelines, logo lockups, and evergreen asset library.",
      },
    ],
  },
];

export default function Brands() {
  return (
    <main className="page">
      <section className="page__hero">
        <h1>Brand Collaborations</h1>
        <p>
          We partner with founders, cultural institutions, and boutique brands on content
          creation, photography, campaign management, and branding that feel unmistakably
          yours.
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
