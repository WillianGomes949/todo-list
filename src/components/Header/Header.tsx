import styles from "./styles.module.css";
import React from "react";
export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div>
          <h1>MyTodoList</h1>
          <p>Bem Vindo...</p>
        </div>
        <span>
          <div>Card 1</div>
          <div>card 2</div>
          <div>card 3</div>
        </span>
      </div>
    </header>
  );
};
