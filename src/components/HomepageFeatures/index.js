import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="Learn embodied AI, robotics fundamentals, control systems, sensors, and humanoid robot intelligence."
    >
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #0f0f2f, #23235b, #4a90e2)",
          padding: "4rem 2rem",
          color: "white",
        }}
      >
        {/* Hero Section */}
        <div
          style={{
            maxWidth: "900px",
            margin: "auto",
            textAlign: "center",
            animation: "fadeIn 1.5s",
          }}
        >
          <h1 style={{ fontSize: "3.2rem", marginBottom: "1rem" }}>
            🤖 Physical AI & Humanoid Robotics
          </h1>

          <p style={{ fontSize: "1.3rem", marginBottom: "2rem" }}>
            A modern, interactive textbook teaching the fundamentals of humanoid robots, 
            embodied intelligence, sensors, control, and real-world Physical AI.
          </p>

          {/* Buttons */}
          <div style={{ marginBottom: "3rem" }}>
            <Link
              className="button button--primary"
              style={{
                padding: "12px 28px",
                marginRight: "1rem",
                fontSize: "1.1rem",
                borderRadius: "10px",
                background: "#4a90e2",
              }}
              to="/docs/intro"
            >
              Start Reading →
            </Link>

            <Link
              className="button button--secondary"
              style={{
                padding: "12px 28px",
                fontSize: "1.1rem",
                borderRadius: "10px",
                background: "white",
                color: "#0f0f2f",
              }}
              to="/docs/chapter2"
            >
              Explore Chapters
            </Link>
          </div>

          {/* Image */}
          <img
            src="/img/humanoid.png"
            alt="Humanoid Robot"
            style={{
              width: "65%",
              maxWidth: "500px",
              margin: "auto",
              display: "block",
              borderRadius: "20px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
              animation: "float 3s ease-in-out infinite",
            }}
          />
        </div>

        {/* Animations */}
        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }

            @keyframes float {
              0% { transform: translateY(0px); }
              50% { transform: translateY(-12px); }
              100% { transform: translateY(0px); }
            }
          `}
        </style>
      </div>
    </Layout>
  );
}
