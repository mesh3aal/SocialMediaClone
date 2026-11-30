import { FeedSortTabs } from "@/components/feed/feed-sort-tabs";
import { PostCard } from "@/components/feed/post-card";
import { getSessionUser } from "@/lib/auth";
import { batchAuthorsForIds, listPostsSorted } from "@/lib/db/queries";
import { FeedSort, Tag } from "@/lib/types";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; tag?: string }>;
}) {
  const sessionUser = await getSessionUser();
  const sp = await searchParams;
  const sortRow = sp.sort;
  const sort: FeedSort =
    sortRow === "new" || sortRow === "top" ? sortRow : "hot";
  const tagFilter = sp.tag?.toLocaleLowerCase();

  const rows = await listPostsSorted(sort, tagFilter, sessionUser?.id);

  const authorIds = [...new Set(rows.map((r) => r.post.authorId))];
  const authorById = await batchAuthorsForIds(authorIds);

  if (sessionUser && authorById.has(sessionUser.id)) {
    authorById.set(sessionUser.id, sessionUser);
  }

  const cards = rows.map((row) => {
    const author = authorById.get(row.post.authorId);
    if (!author) return null;
    return (
      <PostCard
        key={row.post.id}
        post={row.post}
        author={author}
        tagsBySlug={new Map<string, Tag>()}
        score={row.score}
        userVote={row.userVote}
      />
    );
  });
  return (
    <div className="flex gap-8">
      <div className="min-w-0 flex-1">
        <FeedSortTabs />
        <div className="space-y-4">
          {cards}
          {rows.length === 0 && (
            <p className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              No posts match this filter.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
