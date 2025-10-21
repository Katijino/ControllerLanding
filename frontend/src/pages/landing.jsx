import React from "react";

const Landing = () => {
  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#f9fafb",
        color: "#1f2937",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      {/* Logo Placeholder */}
      <img
        src="/src/assets/MigakuExtensionLogo.png"
        alt = "Logo"
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: "#e5e7eb",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      />
      {/* Title */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
        Anki Controller
      </h1>
      <h3 style={{ fontWeight: "400", color: "#6b7280" }}>
        RCOS Project – Stuart Powers
      </h3>

      {/* Overview */}
      <section
        style={{
          maxWidth: "800px",
          textAlign: "center",
          marginTop: "2rem",
          lineHeight: "1.8",
          fontSize: "1.1rem",
        }}
      >
        <p>
          The <strong>Anki Controller</strong> is a compact wireless remote
          designed to make studying with Anki more convenient. Instead of
          constantly reaching for your keyboard or phone, you can use this
          controller to mark your flashcards directly from wherever you’re
          comfortable—whether that’s in bed, on the couch, or at your desk.
        </p>

        <p style={{ marginTop: "1rem" }}>
          The project focuses on building a working prototype that can connect
          seamlessly to both iOS and PC versions of Anki. It aims to provide a
          smoother, hands-free studying experience while remaining portable and
          easy to use. Future updates may include customizable buttons or voice
          controls to further personalize your study sessions.
        </p>
      </section>

      {/* Semester Goals */}
      <section
        style={{
          maxWidth: "800px",
          marginTop: "3rem",
          textAlign: "left",
          lineHeight: "1.6",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
          Semester Goals
        </h2>
        <ul style={{ listStyle: "disc", marginLeft: "1.5rem" }}>
          <li>
            Design, develop, and test a working prototype capable of sending
            Anki commands on iOS and PC.
          </li>
          <li>
            Identify and assemble the required hardware components and
            connection methods.
          </li>
          <li>
            Integrate the software layer with Anki and validate its
            responsiveness and reliability.
          </li>
          <li>
            Polish and document the final prototype for presentation and future
            enhancements.
          </li>
        </ul>
      </section>

      {/* GitHub Link Placeholder */}
      <div style={{ marginTop: "3rem", textAlign: "center" }}>
        <a
          href="https://github.com/Katijino/AnkiAccessory"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#2563eb",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          View Project on GitHub
        </a>
      </div>
    </div>
  );
};

export default Landing;
