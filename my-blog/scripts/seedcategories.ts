import 'dotenv/config';
import { db } from "@/db/client";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";

async function seedCategories() {
  const defaultCategories = ["Technology", "Finance", "Lifestyle", "Education", "Health"];

  for (const name of defaultCategories) {
    const existing = await db.select().from(categories).where(eq(categories.name, name));
    if (existing.length === 0) {
      await db.insert(categories).values({ name });
    }
  }

  console.log("✅ Categories seeded successfully!");
}

seedCategories().catch((err) => {
  console.error("❌ Seeding failed:", err);
});
