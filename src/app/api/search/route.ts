import { NextResponse, type NextRequest } from "next/server";
import { search } from "@/lib/catalog";

/** Mirrors KSHM's GET /search?q= endpoint, backed by the local catalog. */
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, 80);
  return NextResponse.json({ items: await search(q) });
}
