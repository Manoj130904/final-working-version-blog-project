"use client";

import { trpc } from "@/src/utils/trpc";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState(""); // ✅ define categoryId

  const utils = trpc.useUtils();

  const { data: categories, isLoading: catLoading } =
    trpc.categories.getAll.useQuery();

  const createPost = trpc.posts.create.useMutation({
    onSuccess: async () => {
      await utils.posts.getAll.invalidate();
      router.push("/");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !categoryId) {
      alert("All fields are required!");
      return;
    }

    // ✅ send categoryId as number
    createPost.mutate({
      title,
      content,
      categoryId: Number(categoryId),
    });
  };

  if (catLoading)
    return <p className="text-center mt-10 text-gray-500">Loading categories...</p>;

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        ✍️ Create a New Post
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-6 rounded-xl border space-y-5"
      >
        <div>
          <label className="block mb-2 text-gray-700 font-medium">Title</label>
          <input
            type="text"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
          />
        </div>

        <div>
          <label className="block mb-2 text-gray-700 font-medium">Category</label>
          <select
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">-- Select a category --</option>
            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 text-gray-700 font-medium">Content</label>
          <textarea
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            placeholder="Write something amazing..."
          />
        </div>

        <button
          type="submit"
          disabled={createPost.isPending}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {createPost.isPending ? "Publishing..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}

