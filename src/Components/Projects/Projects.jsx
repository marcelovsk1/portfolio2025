import React from "react";
// import { useRef, useState } from "react"; // usado pela lista "All projects" (comentada abaixo)
import styles from "./Projects.module.css";
import projects from "../../Data/projects";
import { SkillChipList } from "../SkillChip/SkillChip";

const featured = projects.filter((project) => project.featured);
// const others = projects
//   .filter((project) => !project.featured)
//   .sort((a, b) => b.year - a.year);

const ProjectLinks = ({ project, className = "" }) => (
  <div className={`${styles.links} ${className}`}>
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noreferrer" className={styles.link}>
        Demo <span aria-hidden="true">↗</span>
      </a>
    )}
    {project.github && (
      <a href={project.github} target="_blank" rel="noreferrer" className={styles.link}>
        Code <span aria-hidden="true">↗</span>
      </a>
    )}
  </div>
);

const Projects = () => {
  /* Lista "All projects" desativada por enquanto — para reativar, descomente este bloco,
     o import de useRef/useState, a constante "others" e o JSX da lista abaixo.

  const [preview, setPreview] = useState(null);
  const previewRef = useRef(null);

  // Move a imagem de prévia junto com o cursor sem re-renderizar o componente
  const handleMouseMove = (event) => {
    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${event.clientX + 24}px, ${
        event.clientY - 90
      }px, 0)`;
    }
  };
  */

  return (
    <section className={styles.container} id="playground">
      <h2 className={styles.title}>Playground</h2>
      <p className={styles.subtitle}>
        Mobile apps, web apps, e-commerce, games and automation — built with Swift, React,
        Shopify, Rails, Unity and Python.
      </p>

      {/* Destaques */}
      <div className={styles.featured}>
        {featured.map((project) => (
          <article key={project.title} className={styles.card}>
            <a
              href={project.demo || project.github}
              target="_blank"
              rel="noreferrer"
              className={styles.cardImage}
              aria-label={`Open ${project.title}`}
            >
              <img src={project.image} alt="" loading="lazy" />
            </a>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <span className={styles.year}>{project.year}</span>
            </div>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.cardFooter}>
              <SkillChipList names={project.stack} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>

      {/* Lista "All projects" desativada por enquanto (ver comentário no topo do componente)
      
      <h3 className={styles.listTitle}>All projects</h3>
      <ul
        className={styles.list}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPreview(null)}
      >
        {others.map((project) => (
          <li
            key={project.title}
            className={styles.row}
            onMouseEnter={() => setPreview(project)}
          >
            <span className={styles.rowYear}>{project.year}</span>
            <img src={project.image} alt="" loading="lazy" className={styles.thumb} />
            <div className={styles.rowMain}>
              <h4 className={styles.rowTitle}>{project.title}</h4>
              <p className={styles.rowDescription}>{project.description}</p>
            </div>
            <SkillChipList names={project.stack} className={styles.rowStack} />
            <ProjectLinks project={project} className={styles.rowLinks} />
          </li>
        ))}
      </ul>

      
      <div
        ref={previewRef}
        className={`${styles.preview} ${preview ? styles.previewVisible : ""}`}
        aria-hidden="true"
      >
        {preview && <img src={preview.image} alt="" />}
      </div>
      */}
    </section>
  );
};

export default Projects;
