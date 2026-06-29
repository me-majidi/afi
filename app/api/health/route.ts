// Static-export friendly health check. `force-static` lets `output: export`
// emit this as a static asset for Phase 0 (GitHub Pages). In Phase 1 (AFI-3),
// when staging moves to a server runtime, drop `force-static` to report live
// dependency health.
export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    status: "ok",
    service: "afi",
    phase: 0,
  });
}
