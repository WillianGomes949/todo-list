import styles from "./styles.module.css";
import React from "react";
export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__top}>
        <h1>MyTodoList</h1>
        <p>Bem Vindo...</p>
      </div>
      <div className={styles.cards}>{/* Cards!!!! */}</div>
    </header>
  );
};
