import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";
export default defineSchema({
  ...authTables,
  requests: defineTable({
    token: v.string(),
    name: v.string(),
    email: v.string(),
    topic: v.string(),
    phone: v.optional(v.string()),
    summary: v.optional(v.string()),
    preferredContact: v.optional(v.union(v.literal("email"), v.literal("text"), v.literal("phone"))),
    status: v.string(),
  }).index("by_token", ["token"]),
});
