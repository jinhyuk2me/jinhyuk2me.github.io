export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
        <a href="/admin/index.html" className="hover:text-gray-900 dark:hover:text-gray-200 transition">
          &copy; {new Date().getFullYear()} Jinhyuk Jang
        </a>
        <div className="flex gap-4">
          <a
            href="https://github.com/jinhyuk2me"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 dark:hover:text-gray-200 transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/jinhyuk2me"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 dark:hover:text-gray-200 transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
