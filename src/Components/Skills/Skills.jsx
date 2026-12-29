import React from "react";
import styles from "./Skills.module.css";
import skillGroups from "../../Data/Skill.json";
import skillIcons from "../../utils/skillIcons";

const Skills = () => {
  return (
    <section className={styles.container} id="skills">
      <h2 className={styles.title}>My Stack</h2>

      <div className={`${styles.list} sky-rule`}>
        {skillGroups.map((group) => (
          <div key={group.category} className={styles.row}>
            <h3 className={styles.category}>{group.category}</h3>

            <ul className={styles.items}>
              {group.items.map((item) => {
                const icon = skillIcons[item.icon];
                return (
                  <li key={item.name} className={styles.item}>
                    {icon && (
                      <icon.Icon
                        className={styles.icon}
                        color={icon.color}
                        aria-hidden="true"
                      />
                    )}
                    {item.name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
