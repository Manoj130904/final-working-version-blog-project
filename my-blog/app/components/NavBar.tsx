"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path: string) =>
    `px-4 py-2 rounded-md transition-colors ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
      <h1 className="text-xl font-bold text-blue-600">My Blog Dashboard</h1>
      <div className="flex space-x-2">
        <Link href="/" className={linkStyle("/")}>
          Home
        </Link>
        <Link href="/posts" className={linkStyle("/posts")}>
          Manage Posts
        </Link>
        <Link href="/posts/new" className={linkStyle("/posts/new")}>
          Add Post
        </Link>
        <Link href="/categories" className={linkStyle("/categories")}>
          Categories
        </Link>
      </div>
    </nav>
  );
}
