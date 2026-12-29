import React from "react";
import "./Intro.css";
import Orb from "../Orb/Orb";

const HEADLINE = ["Code.", "Commerce.", "AI."];

const Intro = () => {
  return (
    <section className="intro-section" id="intro">
      <div className="intro-orb">
        <Orb ringText="Software developer · Web apps · E-Commerce stores · AI tools · " />
      </div>

      <h1 className="intro-title">
        {HEADLINE.map((line, index) => (
          <span
            key={line}
            className="intro-line"
            style={{ animationDelay: `${0.1 + index * 0.12}s` }}
          >
            {line}
          </span>
        ))}
      </h1>

      <p className="intro-subtitle">Software developer building web apps, E&#8209;Commerce stores &amp; AI tools</p>

      {/* Indicador de rolagem: leva para a próxima seção */}
      <a href="#about" className="intro-scroll" aria-label="Scroll to next section">
        <span className="intro-scroll-mouse" aria-hidden="true">
          <span className="intro-scroll-wheel" />
        </span>
        <span className="intro-scroll-label">Scroll</span>
      </a>
    </section>
  );
};

export default Intro;
