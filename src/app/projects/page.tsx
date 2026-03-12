import client from "@tina/__generated__/client";
import Link from "next/link";

export default async function ProjectsPage() {
  const { data } = await client.queries.projectConnection();
  const projects = data.projectConnection.edges?.map((e) => e?.node) ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => {
          if (!project) return null;
          const slug = project._sys.filename;
          return (
            <Link
              key={slug}
              href={`/projects/${slug}`}
              className="block p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 transition"
            >
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl font-semibold">{project.title}</h2>
                <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  {project.status}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                {project.description}
              </p>
              {project.tags && (
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-500 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
