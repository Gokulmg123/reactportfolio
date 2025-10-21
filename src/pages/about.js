import React from "react";
import styles from "../styles/about.module.css";

function About() {
  return (
    <section className={styles.aboutSection}>
      <h2 className={styles.heading}>About Me</h2>

      <div className={styles.content}>
        <p className={styles.para}>
          I am a passionate and dedicated Computer Science graduate with a
          strong interest in building innovative and user-friendly applications.
          With experience in web and mobile development using technologies like
          React, Flutter, and Python, I enjoy turning ideas into functional
          solutions. I am always eager to learn new skills, take on challenges,
          and collaborate with others to create meaningful projects. Beyond
          coding, I value creativity, problem-solving, and continuous growth,
          which drive me to improve both personally and professionally.
        </p>

        <div className={styles.image}>
          <img
            src="/profile.jpeg"   
            alt="Profile"
            className={styles.profileImage}
          />
        </div>
      </div>
    </section>
  );
}

export default About;
