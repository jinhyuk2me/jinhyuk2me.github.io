import client from "@tina/__generated__/client";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const { data } = await client.queries.writingConnection();
  return (
    data.writingConnection.edges?.map((e) => ({
      slug: e?.node?._sys.filename ?? "",
    })) ?? []
  );
}

export default async function WritingDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  try {
    const { data } = await client.queries.writing({
      relativePath: `${slug}.mdx`,
    });
    const post = data.writing;

    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-8">
          <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 capitalize">
            {post.category}
          </span>
          <h1 className="text-3xl font-bold mt-2">{post.title}</h1>
        </div>
        {post.heroImage && (
          <img
            src={post.heroImage}
            alt={post.title}
            className="w-full rounded-lg mb-8"
          />
        )}
        <article className="prose dark:prose-invert max-w-none">
          <TinaMarkdown content={post.body} />
        </article>
      </div>
    );
  } catch {
    notFound();
  }
}
