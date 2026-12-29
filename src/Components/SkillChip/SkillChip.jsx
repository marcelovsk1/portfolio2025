import React from "react";
import styles from "./SkillChip.module.css";
import { getSkillIcon } from "../../utils/skillIcons";

// Chip com ícone + nome da skill. Usado em Experience e Projects.
const SkillChip = ({ name }) => {
  const icon = getSkillIcon(name);

  return (
    <li className={styles.chip}>
      {icon && <icon.Icon className={styles.icon} color={icon.color} aria-hidden="true" />}
      {name}
    </li>
  );
};

export const SkillChipList = ({ names, className = "" }) => (
  <ul className={`${styles.list} ${className}`}>
    {names.map((name) => (
      <SkillChip key={name} name={name} />
    ))}
  </ul>
);

export default SkillChip;
