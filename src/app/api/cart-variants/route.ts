import { NextResponse, type NextRequest } from "next/server";
import { getCartVariantInfo } from "@/lib/catalog";

/** GET /api/cart-variants?ids=a,b → swatch and sizes per variant id, for the bag drawer's lines. */
export async function GET(req: NextRequest) {
  const ids = (req.nextUrl.searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 50);
  return NextResponse.json({ variants: await getCartVariantInfo(ids) });
}
