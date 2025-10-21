import React from "react";
import styles from "../styles/home.module.css";
import { ReactTyped } from "react-typed";
import bgImage from "../assets/image2.jpg"; 
import {Link} from "react-router-dom";


const Home = () => {
  return (
    <section className={styles.home} style={{
      backgroundImage:`url(${bgImage})`,
       backgroundSize: "fit",
        backgroundPosition: "center",
      width: "100%",
      height: "100vh"}}>
      <h1 className={styles.homehead}>Hello, I'm <span className="highlight">Gokul</span></h1>
      
      <h2 className={styles.homehead2}>
        <ReactTyped
          strings={[
            "A Web Developer ",
            "A Flutter Enthusiast ",
            "A Problem Solver ",
          ]}
          typeSpeed={60}
          backSpeed={40}
          loop
        />
      </h2>
      <div className={styles.buttonContainer}>
    <button className={styles.button}><Link to="/projects" style={{textDecoration:"none",color:"white"}}>View my work</Link></button>
    <button className={styles.button}><Link to="/contact" style={{textDecoration:"none",color:"white"}}>Contact me</Link></button>
  </div>
    </section>
  );
};

export default Home;
