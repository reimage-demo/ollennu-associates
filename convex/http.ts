import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

import { auth } from "./auth";
const router = httpRouter();
auth.addHttpRoutes(router);
const topics = [
  "Divorce or separation",
  "Custody or parenting time",
  "Child support",
  "Alimony",
  "Property division",
  "Child protection",
  "Grandparents’ rights",
  "Another family matter",
  "Other legal services",
];
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Cache-Control": "no-store",
  "Content-Type": "application/json",
};
const respond = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers });
for (const path of ["/consultations"]) {
  router.route({
    path,
    method: "OPTIONS",
    handler: httpAction(
      async () => new Response(null, { headers, status: 204 }),
    ),
  });
}
router.route({
  path: "/consultations",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    const input = await req.json().catch(() => null);
    if (
      !input ||
      typeof input.name !== "string" ||
      !input.name.trim() ||
      input.name.length > 100 ||
      typeof input.email !== "string" ||
      input.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email) ||
      (input.phone !== undefined &&
        (typeof input.phone !== "string" || input.phone.length > 32)) ||
      (input.summary !== undefined &&
        (typeof input.summary !== "string" || input.summary.length > 500)) ||
      !topics.includes(input.topic) ||
      typeof input.token !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(input.token)
    )
      return respond({ error: "Check your name, email and topic." }, 400);
    const id = await ctx.runMutation(internal.requests.submit, {
      token: input.token,
      name: input.name.trim(),
      email: input.email.trim(),
      topic: input.topic,
      phone: input.phone?.trim() || "",
      summary: input.summary?.trim() || "",
    });
    return respond({ receipt: id });
  }),
});
export default router;
