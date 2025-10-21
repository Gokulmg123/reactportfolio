import React from "react";
import styles from "../styles/projects.module.css"; 

const Achievements = () => {
  const projectData = [
    {
      id: 1,
      title: "puthon certificate",
      description:
        "A certificate of completion for an online python course.",
      image: "https://www.shutterstock.com/image-vector/python-programming-language-icon-vector-260nw-2486626399.jpg",
      link: "#",
    },
    {
      id: 2,
      title: "React certificate",
      description:
        "A certificate of completion for an online react course.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo_r_CLaO70hAOfcgNNCMr6_Nqd5muatzTAw&s",
      link: "#",
    },
    {
      id: 3,
      title: "Flutter certificate",
      description:
        "A certificate of completion for an online flutter course.",
      image: "https://cdn.prod.website-files.com/655cc140ec69a31f681e0533/655cc140ec69a31f681e05b8_Frame%20143725578.svg",
      link: "#",
    },
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>My Achievements</h2>

        <div className={styles.projectsGrid}>
          {projectData.map((project) => (
            <div className={styles.projectCard} key={project.id}>
              <img src={project.image} alt={project.title} />
              <div className={styles.projectContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} className={styles.btn}>
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
