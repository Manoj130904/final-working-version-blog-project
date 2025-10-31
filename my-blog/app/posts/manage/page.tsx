"use client";

import { trpc } from "@/src/utils/trpc";
import { useState } from "react";
import Link from "next/link";

export default function ManagePostsPage() {
  const utils = trpc.useUtils();
  const { data: posts, isLoading } = trpc.posts.getAll.useQuery();
  const deletePost = trpc.posts.delete.useMutation({
    onSuccess: async () => {
      await utils.posts.getAll.invalidate();
    },
  });

  const [editingPost, setEditingPost] = useState<{
    id: number;
    title: string;
    content: string;
  } | null>(null);

  const updatePost = trpc.posts.update.useMutation({
    onSuccess: async () => {
      await utils.posts.getAll.invalidate();
      setEditingPost(null);
    },
  });

  if (isLoading)
    return <p className="text-center mt-10 text-gray-500">Loading posts...</p>;

  if (!posts || posts.length === 0)
    return (
      <div className="text-center mt-10">
        <p className="text-gray-600 mb-4">No posts found yet.</p>
        <Link
          href="/posts/new"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          ✍️ Create Post
        </Link>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        📚 Manage Your Posts
      </h1>

      <Link
        href="/posts/new"
        className="inline-block mb-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        ➕ Add New Post
      </Link>

      <div className="space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-6 bg-white rounded-xl shadow border space-y-3"
          >
            {editingPost?.id === post.id ? (
              <div className="space-y-3">
                <input
                  className="w-full border p-2 rounded"
                  value={editingPost.title}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, title: e.target.value })
                  }
                />
                <textarea
                  className="w-full border p-2 rounded"
                  value={editingPost.content}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, content: e.target.value })
                  }
                />
                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      updatePost.mutate({
                        id: post.id,
                        title: editingPost.title,
                        content: editingPost.content,
                      })
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    💾 Save
                  </button>
                  <button
                    onClick={() => setEditingPost(null)}
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    ❌ Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <p className="text-gray-700">{post.content}</p>
                <div className="flex gap-4 mt-3">
                  <button
                    onClick={() =>
                      setEditingPost({
                        id: post.id,
                        title: post.title,
                        content: post.content,
                      })
                    }
                    className="bg-yellow-400 text-gray-900 px-4 py-2 rounded hover:bg-yellow-300"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => deletePost.mutate({ id: post.id })}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
