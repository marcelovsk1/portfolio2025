import React, { useState } from "react";
import styles from "./Experience.module.css";
import historyData from "../../Data/History.json";
import educationData from "../../Data/Education.json";
import getImage from "../../utils/getImage";
import projects from "../../Data/projects";
import { SkillChipList } from "../SkillChip/SkillChip";

const TABS = [
  { id: "work", label: "Work Experience", data: historyData },
  { id: "education", label: "Education", data: educationData },
  { id: "playground", label: "Playground" },
];

// Playground: destaques primeiro, depois o resto do mais novo para o mais antigo
const sortedProjects = [
  ...projects.filter((project) => project.featured),
  ...projects.filter((project) => !project.featured).sort((a, b) => b.year - a.year),
];
const INITIAL_PROJECTS = 4;

/*
 * Filtros do Playground. Cada projeto entra num filtro quando alguma
 * tecnologia do seu "stack" (em src/Data/projects.js) está na lista "match".
 * Filtros sem nenhum projeto não aparecem.
 */
const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "shopify", label: "Shopify", match: ["Shopify", "Shopify Liquid", "Theme Development"] },
  { id: "mobile", label: "Mobile", match: ["SwiftUI", "Swift", "Objective-C"] },
  { id: "react", label: "React", match: ["React", "Next.js"] },
  { id: "web", label: "Web", match: ["Ruby on Rails", "Ruby", "JavaScript", "WordPress"] },
  { id: "python", label: "Python", match: ["Python", "Flask"] },
  { id: "ai", label: "AI", match: ["OpenAI API", "ChatGPT", "Claude", "Gemini"] },
  { id: "games", label: "Games", match: ["Unity", "C#"] },
];

const matchesFilter = (project, filter) =>
  !filter.match || (project.stack || []).some((tech) => filter.match.includes(tech));

const availableFilters = PROJECT_FILTERS.map((filter) => ({
  ...filter,
  count: sortedProjects.filter((project) => matchesFilter(project, filter)).length,
})).filter((filter) => filter.count > 0);

const ProjectCard = ({ project }) => {
  const mainLink = project.demo || project.github;

  return (
    <li className={styles.card}>
      <a
        href={mainLink}
        target="_blank"
        rel="noreferrer"
        className={styles.cardImage}
        aria-label={`Open ${project.title}`}
      >
        <img src={project.image} alt="" loading="lazy" />
        <span className={styles.cardArrow} aria-hidden="true">
          ↗
        </span>
      </a>

      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <span className={styles.cardYear}>{project.year}</span>
      </div>

      <p className={styles.cardDescription}>{project.description}</p>

      <div className={styles.cardFooter}>
        {project.stack?.length > 0 && <SkillChipList names={project.stack} />}
        <div className={styles.projectLinks}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className={styles.projectLink}>
              Demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className={styles.projectLink}>
              Code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
};

const Experience = () => {
  const [activeTab, setActiveTab] = useState("work");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const { data } = TABS.find((tab) => tab.id === activeTab);
  const [projectFilter, setProjectFilter] = useState("all");
  const currentFilter = availableFilters.find((filter) => filter.id === projectFilter);
  const filteredProjects = sortedProjects.filter((project) =>
    matchesFilter(project, currentFilter)
  );
  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_PROJECTS);

  const selectFilter = (id) => {
    setProjectFilter(id);
    setShowAllProjects(false);
  };

  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Cool Stuff So Far</h2>

      <div className={styles.tabs} role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* A key força a re-montagem da lista, disparando a animação de entrada a cada troca de aba */}
      {activeTab === "playground" ? (
        <>
          <div className={`${styles.playground} sky-rule`}>
            <div className={styles.filters} role="group" aria-label="Filter projects">
              {availableFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`${styles.filter} ${
                    projectFilter === filter.id ? styles.activeFilter : ""
                  }`}
                  aria-pressed={projectFilter === filter.id}
                  onClick={() => selectFilter(filter.id)}
                >
                  {filter.label}
                  <span className={styles.filterCount}>{filter.count}</span>
                </button>
              ))}
            </div>

            {/* A key re-monta o grid para animar a troca de filtro */}
            <ul className={styles.grid} key={projectFilter}>
              {visibleProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </ul>
          </div>
          {filteredProjects.length > INITIAL_PROJECTS && (
            <button
              type="button"
              className={styles.showMore}
              onClick={() => setShowAllProjects((value) => !value)}
            >
              {showAllProjects
                ? "Show less"
                : `Show all ${currentFilter.id === "all" ? "projects" : currentFilter.label} (${
                    filteredProjects.length
                  })`}
            </button>
          )}
        </>
      ) : (
      <ol className={`${styles.list} sky-rule`} key={activeTab}>
        {data.map((item) => (
          <li key={`${item.organisation}-${item.role}`} className={styles.row}>
            <div className={styles.meta}>
              <span className={styles.period}>
                {item.startDate} – {item.endDate}
              </span>
              <span className={styles.location}>{item.location}</span>
            </div>

            {item.skills?.length > 0 && (
              <SkillChipList names={item.skills} className={styles.skills} />
            )}

            <div className={styles.body}>
              <div className={styles.header}>
                <img
                  src={getImage(item.imageSrc)}
                  alt={`${item.organisation} logo`}
                  className={`${styles.logo} ${item.logoBorder ? styles.logoBorder : ""}`}
                />
                <div>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.organisation}>{item.organisation}</p>
                </div>
              </div>

              {item.experiences.map((experience) => (
                <p key={experience} className={styles.description}>
                  {experience.trim()}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
      )}
    </section>
  );
};

export default Experience;
