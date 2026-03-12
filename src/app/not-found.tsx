import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Page not found.</p>
      <Link
        href="/"
        className="text-gray-900 dark:text-gray-200 underline hover:text-blue-500 dark:hover:text-blue-400 transition"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
