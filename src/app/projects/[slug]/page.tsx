import client from "@tina/__generated__/client";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const { data } = await client.queries.projectConnection();
  return (
    data.projectConnection.edges?.map((e) => ({
      slug: e?.node?._sys.filename ?? "",
    })) ?? []
  );
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  try {
    const { data } = await client.queries.project({
      relativePath: `${slug}.mdx`,
    });
    const project = data.project;

    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{project.title}</h1>
            <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              {project.status}
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {project.description}
          </p>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 transition"
            >
              GitHub ↗
            </a>
          )}
        </div>
        {project.heroImage && (
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full rounded-lg mb-8"
          />
        )}
        <article className="prose dark:prose-invert max-w-none">
          <TinaMarkdown content={project.body} />
        </article>
      </div>
    );
  } catch {
    notFound();
  }
}
