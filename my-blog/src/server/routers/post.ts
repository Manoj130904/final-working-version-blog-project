import { router, publicProcedure } from "../trpc";
import { db } from "@/db/client";
import { posts, categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const postsRouter = router({
  // 🟢 Get all posts (joined with category name)
  getAll: publicProcedure.query(async () => {
    const result = await db
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        published: posts.published,
        created_at: posts.created_at,
        categoryName: categories.name,
      })
      .from(posts)
      .leftJoin(categories, eq(posts.category_id, categories.id))
      .orderBy(posts.created_at);
    return result;
  }),

  // 🟢 Create new post
  create: publicProcedure
    .input(
      z.object({
        title: z.string().min(3),
        content: z.string().min(10),
        categoryId: z.union([z.string(), z.number()]),
      })
    )
    .mutation(async ({ input }) => {
      await db.insert(posts).values({
        title: input.title,
        content: input.content,
        category_id: Number(input.categoryId),
        published: true,
      });
      return { success: true };
    }),

  // 🟢 Edit post
  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(3),
        content: z.string().min(10),
      })
    )
    .mutation(async ({ input }) => {
      await db
        .update(posts)
        .set({
          title: input.title,
          content: input.content,
          updated_at: new Date(),
        })
        .where(eq(posts.id, input.id));
      return { success: true };
    }),

  // 🟢 Delete post
  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(posts).where(eq(posts.id, input.id));
      return { success: true };
    }),
});
