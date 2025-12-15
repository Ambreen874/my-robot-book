import React from "react";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

export default function Home() {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="A modern textbook for embodied intelligence and humanoid robots"
    >
      <main className={styles.hero}>
        <div className={styles.content}>
          <h1>🤖 Physical AI & Humanoid Robotics</h1>
          <p>
            A modern, interactive textbook teaching the fundamentals of humanoid
            robots, embodied intelligence, sensors, control, and real-world
            Physical AI.
          </p>

          <div className={styles.buttons}>
            <a className={styles.primary} href="/docs/intro">
              Start Reading →
            </a>
            <a className={styles.secondary} href="/docs">
              Explore Chapters
            </a>
          </div>
        </div>
      </main>
    </Layout>
  );
}

