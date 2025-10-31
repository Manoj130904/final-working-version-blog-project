"use client";

import { trpc } from "@/src/utils/trpc";

export default function CategoriesPage() {
  const { data: categories, isLoading } = trpc.categories.getAll.useQuery();
  const { data: posts } = trpc.posts.getAll.useQuery();

  if (isLoading) return <p className="text-center mt-10">Loading categories...</p>;

  if (!categories || categories.length === 0)
    return <p className="text-center mt-10">No categories found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">📊 Category Summary</h1>
      <ul className="space-y-3">
        {categories.map((cat) => {
          const count = posts?.filter((p) => p.categoryName === cat.name).length || 0;
          return (
            <li
              key={cat.id}
              className="flex justify-between items-center p-4 bg-white shadow rounded-lg"
            >
              <span className="font-medium">{cat.name}</span>
              <span className="text-gray-500">{count} posts</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
