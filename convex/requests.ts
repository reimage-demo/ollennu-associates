import { getAuthUserId } from "@convex-dev/auth/server";
import {
  internalMutation,
  query,
  mutation,
  type QueryCtx,
} from "./_generated/server";
import { v } from "convex/values";

export const submit = internalMutation({
  args: {
    token: v.string(),
    name: v.string(),
    email: v.string(),
    topic: v.string(),
    phone: v.optional(v.string()),
    summary: v.optional(v.string()),
    preferredContact: v.optional(v.union(v.literal("email"), v.literal("text"), v.literal("phone"))),
  },
  handler: async (ctx, input) => {
    const prior = await ctx.db
      .query("requests")
      .withIndex("by_token", (q) => q.eq("token", input.token))
      .unique();
    if (prior) return prior._id;
    return ctx.db.insert("requests", { ...input, status: "New" });
  },
});
async function requireStaff(ctx: QueryCtx) {
  const id = await getAuthUserId(ctx);
  const user = id && (await ctx.db.get(id));
  if (!user || !user.email || user.email !== process.env.STAFF_EMAIL)
    throw new Error("Staff sign-in required.");
}
export const inbox = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx);
    const records = await ctx.db.query("requests").order("desc").collect();
    return records.map(({ token, ...row }) => row);
  },
});
export const change = mutation({
  args: { id: v.id("requests"), status: v.string() },
  handler: async (ctx, { id, status }) => {
    await requireStaff(ctx);
    if (!["New", "Contacted", "Closed"].includes(status))
      throw new Error("Invalid status.");
    await ctx.db.patch(id, { status });
  },
});
