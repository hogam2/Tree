import { profile } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/clicks/[id]">,
) {
  const { id } = await params;
  if (!profile.links.some((link) => link.id === id)) {
    return new Response(null, { status: 404 });
  }

  try {
    await recordClick(id);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return new Response(null, { status: 503 });
  }
}
