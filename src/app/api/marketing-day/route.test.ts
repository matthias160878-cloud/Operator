import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/marketing-day/route";

const req = (body: unknown) =>
  new Request("http://x/api/marketing-day", { method: "POST", body: JSON.stringify(body) });

describe("POST /api/marketing-day", () => {
  it("lehnt leeres Thema ab", async () => {
    expect((await POST(req({ topic: "" }))).status).toBe(400);
  });

  it("liefert 5 Phasen", async () => {
    const res = await POST(req({ topic: "KI im Marketing" }));
    expect(res.status).toBe(200);
    expect((await res.json()).phases).toHaveLength(5);
  });
});
