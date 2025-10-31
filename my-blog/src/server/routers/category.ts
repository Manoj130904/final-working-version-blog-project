import { router, publicProcedure } from "../trpc";
import { db } from "@/db/client";
import { categories } from "@/db/schema";
import { z } from "zod";

// Utility to create URL-friendly slugs
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export const categoryRouter = router({
  getAll: publicProcedure.query(async () => {
    return await db.select().from(categories);
  }),

  // ✅ Add createCategory mutation
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(2, "Category name must be at least 2 characters long"),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const slug = slugify(input.name);
      await db.insert(categories).values({
        name: input.name,
        slug,
        description: input.description ?? "",
      });
      return { success: true };
    }),
});
