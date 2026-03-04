import React from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Weddings & Events", href: "/weddings" },
  { label: "Brands", href: "/brands" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo__mark">BL</div>
        <div>
          <p className="logo__name">Bayt Levant</p>
          <p className="logo__tag">Visual Studio</p>
        </div>
      </div>
      <nav className="nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.href}
            className={({ isActive }) =>
              `nav__link${isActive ? " nav__link--active" : ""}`
            }
            end={link.href === "/"}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
