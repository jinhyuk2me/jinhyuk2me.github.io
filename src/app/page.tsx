export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-4">Jinhyuk Jang</h1>
      <p className="text-lg text-gray-500 dark:text-gray-400 mb-2">
        Robotics Software Engineer
      </p>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Building tools for robots, data, and learning.
      </p>
      <div className="flex gap-4">
        <a
          href="/projects"
          className="px-4 py-2 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded-lg hover:opacity-80 transition"
        >
          Projects
        </a>
        <a
          href="/writing"
          className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition"
        >
          Writing
        </a>
      </div>
    </div>
  );
}
