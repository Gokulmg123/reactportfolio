import React from "react";
import styles from "../styles/footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Gokul. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
