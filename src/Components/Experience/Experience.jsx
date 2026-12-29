import React, { useState } from "react";
import styles from "./Experience.module.css";
import historyData from "../../Data/History.json";
import educationData from "../../Data/Education.json";
import getImage from "../../utils/getImage";
import { SkillChipList } from "../SkillChip/SkillChip";

const TABS = [
  { id: "work", label: "Work Experience", data: historyData },
  { id: "education", label: "Education", data: educationData },
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState("work");
  const { data } = TABS.find((tab) => tab.id === activeTab);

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
                  className={styles.logo}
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
    </section>
  );
};

export default Experience;
