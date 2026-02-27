export const dynamic = "force-dynamic";

type PostRow = {
  id: string;
  farm_id: string;
  template: string | null;
  caption: string | null;
  hashtags: string | null;
  status: string | null;
  created_at: string;
};

export default async function HomePage() {
  // This runs on the server
  const res = await fetch("http://localhost:3000/api/supabase-test", {
    cache: "no-store",
  });

  const json = await res.json();

  const posts: PostRow[] = json?.data ?? [];

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 40, marginBottom: 8 }}>Local Harvest AI</h1>
      <p style={{ marginBottom: 24 }}>
        Draft posts, newsletters, and content ideas for small farms.
      </p>

      <h2 style={{ fontSize: 22, marginBottom: 12 }}>Supabase Posts (test)</h2>

      <pre
        style={{
          background: "#111",
          color: "#0f0",
          padding: 12,
          borderRadius: 8,
          overflowX: "auto",
          marginBottom: 24,
        }}
      >
        {JSON.stringify(json, null, 2)}
      </pre>

      <ul>
        {posts.map((p) => (
          <li key={p.id} style={{ marginBottom: 12 }}>
            <div>
              <strong>{p.template ?? "(no template)"}</strong> —{" "}
              {p.status ?? "(no status)"}
            </div>
            <div>{p.caption ?? "(no caption)"}</div>
            <small>farm_id: {p.farm_id}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}