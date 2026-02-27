import { createClient } from "@supabase/supabase-js";

export async function GET() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    if (!url || !anon) {
      return new Response(
        JSON.stringify({ ok: false, error: "Missing env vars" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(url, anon);

    const { data, error } = await supabase
  .from("posts")
  .select("*")
  .order("created_at", { ascending: false })
  .limit(20);

    return new Response(
      JSON.stringify({ ok: !error, data, error }),
      { status: error ? 500 : 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ ok: false, error: String(e) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}