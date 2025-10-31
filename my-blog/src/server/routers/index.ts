import { router } from "../trpc";
import { postsRouter } from "../routers/post";
import { categoryRouter } from "../routers/category"; // ✅ Import category router

// Combine all routers into the main app router
export const appRouter = router({
  posts: postsRouter,
  categories: categoryRouter, // ✅ Register category routes
});

// Export type for tRPC client
export type AppRouter = typeof appRouter;
