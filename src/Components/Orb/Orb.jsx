import React, { useEffect, useId, useState } from "react";
import styles from "./Orb.module.css";

// Respeita a preferência do sistema por menos movimento (o SVG animado não obedece ao CSS)
const usePrefersReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
};

/*
 * Esfera "céu com nuvem": azul forte em cima, azul claro embaixo e uma faixa de nuvem
 * na diagonal. As bordas da nuvem vêm de um filtro de turbulência (ruído) que é animado,
 * então a nuvem fica se transformando devagar enquanto desliza. Puramente decorativa.
 */
const Orb = ({ className = "", ringText, size }) => {
  const id = useId().replace(/:/g, "");
  const reducedMotion = usePrefersReducedMotion();
  const still = reducedMotion ? styles.still : "";
  // size (opcional) sobrescreve o tamanho padrão definido no CSS, ex.: size="40px"
  const sizeStyle = size ? { "--orb-size": size } : undefined;

  const sphere = (
    <div
      className={`${styles.orb} ${still} ${ringText ? "" : className}`}
      style={sizeStyle}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className={styles.svg}>
        <defs>
          <clipPath id={`${id}-clip`}>
            <circle cx="100" cy="100" r="100" />
          </clipPath>

          {/* Céu: azul mais forte em cima, clareando embaixo */}
          <linearGradient id={`${id}-sky`} x1="0.2" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#3f9fe2" />
            <stop offset="45%" stopColor="#52b3ec" />
            <stop offset="75%" stopColor="#a9dcf7" />
            <stop offset="100%" stopColor="#bfe6fa" />
          </linearGradient>

          {/* Faixa de nuvem: branca no meio, sumindo nas bordas */}
          <linearGradient id={`${id}-band`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f2faff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#dff2fd" stopOpacity="0" />
          </linearGradient>

          {/* Turbulência que deforma as bordas e dá textura de nuvem */}
          <filter id={`${id}-cloud`} x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.035"
              numOctaves="4"
              seed="7"
              result="noise"
            >
              {!reducedMotion && (
                <animate
                  attributeName="baseFrequency"
                  dur="24s"
                  values="0.012 0.035; 0.016 0.028; 0.011 0.04; 0.012 0.035"
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        <g clipPath={`url(#${id}-clip)`}>
          <rect width="200" height="200" fill={`url(#${id}-sky)`} />

          <g filter={`url(#${id}-cloud)`}>
            <g className={styles.drift}>
              {/* névoa clara na parte de baixo */}
              <rect
                x="-80"
                y="118"
                width="360"
                height="140"
                fill="#d9f0fc"
                opacity="0.55"
                transform="rotate(-24 100 100)"
              />
              {/* faixa principal de nuvem */}
              <rect
                x="-80"
                y="82"
                width="360"
                height="70"
                fill={`url(#${id}-band)`}
                transform="rotate(-24 100 100)"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );

  if (!ringText) return sphere;

  // Com ringText: um anel de texto gira em volta da esfera
  return (
    <div className={`${styles.withRing} ${still} ${className}`} style={sizeStyle} aria-hidden="true">
      <svg viewBox="0 0 300 300" className={styles.ring}>
        <defs>
          <path
            id={`${id}-ring`}
            d="M 150,150 m -128,0 a 128,128 0 1,1 256,0 a 128,128 0 1,1 -256,0"
          />
        </defs>
        <text className={styles.ringText}>
          {/* textLength = circunferência, para o texto fechar o círculo sem buraco */}
          <textPath href={`#${id}-ring`} textLength="802" lengthAdjust="spacing">
            {ringText}
          </textPath>
        </text>
      </svg>
      <div className={styles.center}>{sphere}</div>
    </div>
  );
};

export default Orb;
