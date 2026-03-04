import React, { useState } from "react";

export default function Accordion({ title, content }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className={`accordion ${open ? "accordion--open" : ""}`}
      onClick={() => setOpen((prev) => !prev)}
    >
      <span>{title}</span>
      <span className="accordion__icon">{open ? "−" : "+"}</span>
      {open ? <p className="accordion__content">{content}</p> : null}
    </button>
  );
}
