import React from "react";
import styles from "../styles/projects.module.css"; 

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "Portfolio Website",
      description:
        "A responsive personal portfolio website built with HTML, CSS, and js.",
      image: "https://marketplace.canva.com/EAFwckKNjDE/2/0/1600w/canva-black-white-grayscale-portfolio-presentation-vzScEqAI__M.jpg",
      link: "#",
    },
    {
      id: 2,
      title: "Music player app",
      description:
        "A music player app created using flutter .",
      image: "https://www.shutterstock.com/image-vector/responsive-mobile-music-player-interface-600nw-2584886793.jpg",
      link: "#",
    },
    {
      id: 3,
      title: "AI Voice Assistant",
      description:
        "A desktop AI-powered assistant that executes tasks through voice commands.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-XWSXKQSEQ6kqOMBkB0cAXLqwIzqiXvSUXg&s",
      link: "#",
    },
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>My Projects</h2>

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

export default Projects;
