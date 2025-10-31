import { initTRPC } from "@trpc/server";

const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;

// ✅ Add this — used by your API route
export const createContext = async () => ({});
