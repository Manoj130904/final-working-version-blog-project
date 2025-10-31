import "./globals.css";
import { TRPCProvider } from "@/src/utils/trpc";

export const metadata = {
  title: "My Blog App",
  description: "A simple full-stack blog platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center">
        <TRPCProvider>
          <main className="w-full max-w-3xl mx-auto p-6">
            {/* Header */}
            <header className="text-center mb-10">
              <h1 className="text-3xl font-bold text-indigo-600">My Blog</h1>
              <p className="text-gray-500 mt-2">
                Manage your posts and categories easily
              </p>
            </header>

            {/* ✅ Navigation Bar */}
            <nav className="flex justify-center space-x-6 mb-6 text-indigo-600 font-medium">
              <a
                href="/"
                className="hover:text-indigo-800 transition-colors duration-200"
              >
                📝 Posts
              </a>
              <a
                href="/posts/manage"
                className="hover:text-indigo-800 transition-colors duration-200"
              >
                ⚙️ Manage Posts
              </a>
              <a
                href="/categories"
                className="hover:text-indigo-800 transition-colors duration-200"
              >
                🗂️ Categories
              </a>
              <a
                href="/posts/new"
                className="hover:text-indigo-800 transition-colors duration-200"
              >
                ➕ Add Post
              </a>
            </nav>

            {/* Page Content */}
            <div className="bg-white shadow-md rounded-2xl p-6 w-full">
              {children}
            </div>
          </main>
        </TRPCProvider>
      </body>
    </html>
  );
}
