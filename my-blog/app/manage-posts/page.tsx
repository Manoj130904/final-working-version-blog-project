"use client";

import { trpc } from "@/src/utils/trpc";
import { useState } from "react";

export default function ManagePostsPage() {
  const postsQuery = trpc.posts.getAll.useQuery();
  const utils = trpc.useUtils();

  const updatePost = trpc.posts.update.useMutation({
    onSuccess: () => utils.posts.getAll.invalidate(),
  });

  const deletePost = trpc.posts.delete.useMutation({
    onSuccess: () => utils.posts.getAll.invalidate(),
  });

  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState({ title: "", slug: "", content: "" });

  if (postsQuery.isLoading) return <p>Loading posts...</p>;
  if (postsQuery.error) return <p>Error: {postsQuery.error.message}</p>;

  const handleEdit = (post: any) => {
    setEditId(post.id);
    setEditData({ title: post.title, slug: post.slug, content: post.content });
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editId) return;
    updatePost.mutate({ id: editId, ...editData });
    setEditId(null);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-gray-900 text-white rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Manage Posts</h1>

      {postsQuery.data?.map((post) => (
        <div key={post.id} className="mb-4 p-4 border border-gray-700 rounded">
          {editId === post.id ? (
            <form onSubmit={handleUpdate} className="space-y-2">
              <input
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                className="w-full p-2 bg-gray-800 rounded"
              />
              <input
                value={editData.slug}
                onChange={(e) => setEditData({ ...editData, slug: e.target.value })}
                className="w-full p-2 bg-gray-800 rounded"
              />
              <textarea
                value={editData.content}
                onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                className="w-full p-2 bg-gray-800 rounded h-24"
              />
              <div className="flex gap-2">
                <button type="submit" className="bg-blue-600 px-3 py-1 rounded">Save</button>
                <button type="button" onClick={() => setEditId(null)} className="bg-gray-600 px-3 py-1 rounded">Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-400 text-sm mb-2">
                Category: {post.categoryName || "Uncategorized"}
              </p>
              <p className="mb-2">{post.content}</p>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(post)} className="bg-yellow-600 px-3 py-1 rounded">Edit</button>
                <button
                  onClick={() => deletePost.mutate({ id: post.id })}
                  className="bg-red-600 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
