import React from "react";
import styles from "../styles/skills.module.css";

const Skills = () => {
  const data = [
    { id: 1, skill: "HTML", icon: "fab fa-html5" },
    { id: 2, skill: "CSS", icon: "fab fa-css3-alt" },
    { id: 3, skill: "JavaScript", icon: "fab fa-js" },
    { id: 4, skill: "Python", icon: "fab fa-python" },
    { id: 5, skill: "Dart", icon: "fas fa-code" },
    { id: 6, skill: "React", icon: "fab fa-react" },
    { id: 7, skill: "Figma", icon: "fab fa-figma" },
  ];

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>My Skills</h2>
        <div className={styles.skillsGrid}>
          {data.map((d) => (
            <div className={styles.skillCard} key={d.id}>
              <i className={d.icon}></i>
              <p>{d.skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
