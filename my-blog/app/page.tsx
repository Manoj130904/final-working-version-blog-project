"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* 🌟 Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow bg-gradient-to-b from-blue-600 to-blue-800 text-white text-center px-6 py-20">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to <span className="text-yellow-300">MyBlog</span>
        </h1>
        <p className="text-lg max-w-2xl mb-8">
          Write, edit, and organize your thoughts effortlessly.
          Explore insightful posts across Technology, Finance, and more.
        </p>
        <div className="space-x-4">
          <Link
            href="/posts/new"
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            ✍️ Create Post
          </Link>
          <Link
            href="/categories"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            📂 View Categories
          </Link>
        </div>
      </section>

      {/* ⚡ Features Section */}
      <section className="bg-white py-16 text-gray-800">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-8">Why Use MyBlog?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">📝 Easy Post Management</h3>
              <p>
                Create, edit, or delete posts in seconds with a clean and intuitive interface.
              </p>
            </div>
            <div className="p-6 border rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">📊 Organized by Category</h3>
              <p>
                Keep your posts structured by assigning categories like Tech, Finance, or Health.
              </p>
            </div>
            <div className="p-6 border rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">🌐 Instant Access</h3>
              <p>
                Access your blog dashboard anytime, anywhere — all data synced via PostgreSQL.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🧭 Footer Section */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p className="mb-2">
          Built with ❤️ using Next.js, tRPC, Drizzle ORM, and PostgreSQL.
        </p>
        <p>
          © {new Date().getFullYear()} MyBlog. All rights reserved.
        </p>
      </footer>
    </main>
  );
}


