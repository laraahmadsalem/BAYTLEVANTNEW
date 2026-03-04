import React from "react";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
    alt: "Styled tabletop with coffee and cherries",
  },
  {
    src: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1400&q=80",
    alt: "Creative work with props and hands",
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    alt: "Creative camera and moodboard",
  },
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__banner">
          <img src={heroImages[0].src} alt={heroImages[0].alt} />
        </div>
        <div className="hero__copy">
          <p className="eyebrow">We create for two kinds of dreamers.</p>
          <h1>Rooted in tradition, crafted for modern stories.</h1>
          <p>
            For couples planning their biggest celebration, we document your story with
            the intimacy it deserves. No posed perfection, just real moments captured
            with cinematic depth. From intimate ceremonies to grand celebrations, we are
            there for the laughter, the tears, and everything in between.
          </p>
          <p>
            For brands ready to tell their story boldly, we craft visual campaigns that
            cut through the noise. Whether you are launching something new or reimagining
            something established, we dig into what makes you different and translate
            that into imagery that actually moves people.
          </p>
          <p>
            This is visual storytelling passed down through generations, where every
            frame carries the weight of tradition and the warmth of human connection.
          </p>
        </div>
      </section>

      <section className="process">
        <h2>Our Creative Process</h2>
        <div className="process__gallery">
          {heroImages.map((image) => (
            <div key={image.src} className="process__image">
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
        <div className="process__details">
          <p>
            Weddings, content creation, and other events live side-by-side in our
            calendar. Each experience begins with thoughtful discovery and a visual plan
            that honors your story.
          </p>
        </div>
      </section>
    </main>
  );
}
