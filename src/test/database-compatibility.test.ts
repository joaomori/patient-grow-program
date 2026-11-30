import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const config = Object.fromEntries(
  readFileSync(".env", "utf8")
    .split("\n")
    .filter(line => line.includes("="))
    .map(line => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1).replace(/^"|"$/g, "")];
    }),
);

const api = config.VITE_SUPABASE_URL;
const key = config.VITE_SUPABASE_PUBLISHABLE_KEY;
if (!api || !key) throw new Error("Public project configuration is required");

async function rpc(name: string, body: Record<string, unknown>) {
  return fetch(`${api}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("database compatibility: public API", () => {
  it("normalizes Brazilian 10-digit phone numbers with country code 55", async () => {
    const response = await rpc("normalize_phone", { p: "(16) 3234-5678" });
    expect(response.status).toBe(200);
    expect(await response.json()).toBe("551632345678");
  });

  it("normalizes Brazilian 11-digit phone numbers with country code 55", async () => {
    const response = await rpc("normalize_phone", { p: "(16) 99999-1234" });
    expect(response.status).toBe(200);
    expect(await response.json()).toBe("5516999991234");
  });

  it("grants visitors only the public active-affiliate columns", async () => {
    const response = await fetch(`${api}/rest/v1/affiliates?select=id,referral_code,is_active&is_active=eq.true&limit=1`, { headers: { apikey: key } });
    expect(response.status).toBe(200);
    const rows = await response.json();
    expect(rows.length).toBe(1);
    expect(Object.keys(rows[0]).sort()).toEqual(["id", "is_active", "referral_code"]);
    expect(rows[0].is_active).toBe(true);
  });

  it("does not grant visitors the private affiliate user identifier", async () => {
    const response = await fetch(`${api}/rest/v1/affiliates?select=user_id&limit=1`, { headers: { apikey: key } });
    expect(response.status).toBe(401);
    expect((await response.json()).code).toBe("42501");
  });

  it("requires authentication to create affiliate membership", async () => {
    const response = await rpc("ensure_my_affiliate", {});
    expect(response.status).toBe(401);
    expect((await response.json()).code).toBe("42501");
  });

  it("does not let anonymous visitors delete affiliate membership", async () => {
    const response = await rpc("admin_delete_affiliate", { p_affiliate_id: "00000000-0000-0000-0000-000000000000" });
    expect(response.status).toBe(401);
    expect((await response.json()).code).toBe("42501");
  });
});