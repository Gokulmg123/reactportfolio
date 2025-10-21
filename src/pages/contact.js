import React from "react";
import styles from "../styles/contact.module.css"; 

function Contact() {
  return (
    
    <section className={styles.contact}>
        <h2 className={styles.sectiontitle}>Contact me</h2>
      <div className={styles.formField}>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button type="submit">Send</button>
      </div>
    </section>
  );
}

export default Contact;
