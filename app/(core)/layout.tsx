import { LeftSidebar } from "@/components/layouts/left-sidebar";
import Navbar from "@/components/layouts/navbar";
import { getSessionUser } from "@/lib/auth";
import { listTagsWithCounts } from "@/lib/db/queries";

export default async function CoreGroupLayout({ children }: LayoutProps<"/">) {
  const [user, tagItems] = await Promise.all([
    getSessionUser(),
    listTagsWithCounts(),
  ]);
  return (
    <>
      <Navbar />
      <div className="mx-auto flex max-w-300 gap-8 px-4 pb-16 pt-2">
        <LeftSidebar showCta={!user} tagItems={tagItems} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  );
}
