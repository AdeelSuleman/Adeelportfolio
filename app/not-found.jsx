export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0B0D19",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <h1 style={{ fontSize: "4rem", color: "#d68c45", margin: 0 }}>404</h1>
      <p style={{ fontSize: "1.2rem", marginTop: "1rem", color: "#aaa6c3" }}>
        Page not found
      </p>
      <a
        href="/"
        style={{
          marginTop: "2rem",
          padding: "0.6rem 1.5rem",
          background: "#d68c45",
          color: "#0B0D19",
          borderRadius: "2rem",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        Go Home
      </a>
    </div>
  );
}
