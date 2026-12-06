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
    const method = input?.preferredContact;
    const byPhone = method === "text" || method === "phone";
    if (
      !input ||
      typeof input.name !== "string" ||
      !input.name.trim() ||
      input.name.length > 100 ||
      typeof input.email !== "string" ||
      input.email.length > 254 ||
      ((!byPhone || input.email) &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) ||
      (method !== undefined && !["email", "text", "phone"].includes(method)) ||
      (byPhone &&
        (typeof input.phone !== "string" ||
          !/^[+0-9().\s-]+$/.test(input.phone) ||
          input.phone.replace(/\D/g, "").length < 7)) ||
      (input.phone !== undefined &&
        (typeof input.phone !== "string" || input.phone.length > 32)) ||
      typeof input.summary !== "string" ||
      !input.summary.trim() ||
      input.summary.length > 3000 ||
      !topics.includes(input.topic) ||
      typeof input.token !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(input.token)
    )
      return respond(
        { error: "Check your story, name, email and topic." },
        400,
      );
    const id = await ctx.runMutation(internal.requests.submit, {
      token: input.token,
      name: input.name.trim(),
      email: input.email.trim(),
      topic: input.topic,
      phone: input.phone?.trim() || "",
      summary: input.summary.trim(),
      ...(method !== undefined ? { preferredContact: method } : {}),
    });
    return respond({ receipt: id });
  }),
});
export default router;
