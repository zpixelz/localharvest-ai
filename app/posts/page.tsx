export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const res = await fetch("http://localhost:3000/api/supabase-test", {
    cache: "no-store",
  });

  const json = await res.json();

  return (
    <main style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Posts</h1>

      <pre
        style={{
          background: "#111",
          color: "#0f0",
          padding: 16,
          borderRadius: 12,
          overflowX: "auto",
        }}
      >
        {JSON.stringify(json, null, 2)}
      </pre>

      {json?.data?.length ? (
        <ul style={{ marginTop: 16 }}>
          {json.data.map((p: any) => (
            <li key={p.id} style={{ marginBottom: 12 }}>
              <div><b>{p.template}</b> — {p.status}</div>
              <div>{p.caption}</div>
              <div style={{ fontSize: 12, opacity: 0.75 }}>
                farm_id: {p.farm_id}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ marginTop: 16 }}>No posts found.</p>
      )}
    </main>
  );
}