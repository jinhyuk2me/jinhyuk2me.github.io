import client from "@tina/__generated__/client";
import Link from "next/link";

export default async function WritingPage() {
  const { data } = await client.queries.writingConnection();
  const posts = data.writingConnection.edges?.map((e) => e?.node) ?? [];

  const categories = ["architecture", "building", "essays"] as const;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Writing</h1>
      {categories.map((category) => {
        const filtered = posts.filter((p) => p?.category === category);
        if (filtered.length === 0) return null;
        return (
          <section key={category} className="mb-10">
            <h2 className="text-lg font-semibold capitalize mb-4 text-gray-900 dark:text-gray-100">
              {category}
            </h2>
            <div className="space-y-4">
              {filtered.map((post) => {
                if (!post) return null;
                const slug = post._sys.filename;
                return (
                  <Link
                    key={slug}
                    href={`/writing/${slug}`}
                    className="block group"
                  >
                    <h3 className="font-medium group-hover:text-blue-500 dark:group-hover:text-blue-400 transition">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {post.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
