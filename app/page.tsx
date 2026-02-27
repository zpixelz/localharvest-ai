export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 40, fontWeight: 800 }}>Local Harvest AI</h1>
      <p style={{ marginTop: 12, fontSize: 18 }}>
        Draft posts, newsletters, and content ideas for small farms.
      </p>

      <div style={{ marginTop: 24 }}>
        <a href="/login">Login</a> {" | "}
        <a href="/signup">Sign up</a>
      </div>
    </main>
  );
}