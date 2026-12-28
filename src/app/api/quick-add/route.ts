import { NextResponse, type NextRequest } from "next/server";
import { getProduct } from "@/lib/catalog";

/** GET /api/quick-add?handle=x → the full product (finishes, sizes, galleries) for the quick-add modal. */
export async function GET(req: NextRequest) {
  const product = await getProduct(req.nextUrl.searchParams.get("handle") ?? "");
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}
