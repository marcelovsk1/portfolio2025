import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./About.css";
import eu from "../../img/EUU.jpg";

gsap.registerPlugin(ScrollTrigger);

// Fatos rápidos exibidos abaixo do texto (mesmo estilo de linhas da seção Skills)
const FACTS = [
  { label: "Currently", value: "Shopify Developer at Abra · LLM Trainer at Revelo" },
  { label: "Studying", value: "Master's in Software Engineering at USP" },
  { label: "Background", value: "Le Wagon Montréal · Business Administration" },
];

const About = () => {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const animations = [
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: textRef.current, start: "top 85%" },
        }
      ),
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: imageRef.current, start: "top 85%" },
        }
      ),
    ];

    return () => animations.forEach((animation) => animation.kill());
  }, []);

  return (
    <section className="aboutSection" id="about">
      <h2 className="about-title">Nice to Meet You</h2>

      <div className="about-grid sky-rule">
        <div className="about-content" ref={textRef}>
          <p className="about-lead">
            I'm a software developer who loves building products where clean code meets good
            user experience.
          </p>

          <p className="about-text">
            I graduated from <strong>Le Wagon Montréal</strong> with a strong foundation in
            full-stack development, and today I work across Shopify, React, Swift and AI.
          </p>
          <p className="about-text">
            Most of my day-to-day is on <strong>Shopify</strong>. As a Shopify Developer at Abra, I
            build theme customizations, dynamic pricing and onboarding tools that automate store
            setup — and I've shipped custom themes, sections and Polaris apps with Liquid, Web
            Components, Tapcart and Klaviyo.
          </p>
          <p className="about-text">
            On the AI side, I work as an <strong>LLM Trainer</strong> at Revelo, helping
            post-train large models through response evaluation, SFT, RLHF and DPO. I also build
            with AI — from AI agents and RAG to MCP integrations with the Claude and OpenAI APIs.
          </p>
          <p className="about-text">
            I'm currently pursuing a <strong>Master's in Software Engineering at USP</strong>,
            expanding my engineering skills to build robust and scalable applications.
          </p>

          <dl className="about-facts">
            {FACTS.map((fact) => (
              <div key={fact.label} className="about-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="about-figure" ref={imageRef}>
          <img src={eu} alt="Marcelo Amaral" className="about-photo" />
        </figure>
      </div>
    </section>
  );
};

export default About;
