// scripts/seed.ts
import 'dotenv/config';
import { db } from '../db/client';
import { posts } from '../db/schema';

async function seed() {
  try {
    await db.insert(posts).values([
      {
        title: 'First Post',
        slug: 'first-post',
        content: 'This is a seeded post for testing.',
      },
      {
        title: 'Second Post',
        slug: 'second-post',
        content: 'Another example post inserted via seed script.',
      },
    ]);
    console.log('✅ Seeded successfully!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  }
}

seed();

