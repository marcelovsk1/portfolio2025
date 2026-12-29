import React, { useEffect, useState } from "react";
import {
  LuHouse,
  LuUserRound,
  LuLayers,
  LuBriefcaseBusiness,
  LuLinkedin,
  LuGithub,
} from "react-icons/lu";
import styles from "./Navbar.module.css";
import Orb from "../Orb/Orb";

const LINKS = [
  { id: "intro", label: "Home", Icon: LuHouse },
  { id: "about", label: "About", Icon: LuUserRound },
  { id: "skills", label: "Stack", Icon: LuLayers },
  { id: "experience", label: "Experience", Icon: LuBriefcaseBusiness },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marceloamaralalves/", Icon: LuLinkedin },
  { label: "GitHub", href: "https://github.com/marcelovsk1", Icon: LuGithub },
];

/*
 * Sidebar flutuante: vertical à esquerda no desktop, vira uma barra horizontal
 * no rodapé da tela no mobile. O nome de cada link aparece numa etiqueta no hover.
 */
const Navbar = () => {
  const [active, setActive] = useState("intro");

  // Marca a seção que está no meio da tela
  useEffect(() => {
    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={styles.nav} aria-label="Main">
      <a href="#intro" className={styles.logo} aria-label="Back to top">
        <Orb size="40px" />
      </a>

      <span className={styles.divider} aria-hidden="true" />

      <ul className={styles.links}>
        {LINKS.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`${styles.item} ${active === id ? styles.active : ""}`}
              aria-label={label}
              aria-current={active === id ? "true" : undefined}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span className={styles.tooltip}>{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <span className={styles.divider} aria-hidden="true" />

      <ul className={styles.links}>
        {SOCIALS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={styles.item}
              aria-label={label}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span className={styles.tooltip}>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
