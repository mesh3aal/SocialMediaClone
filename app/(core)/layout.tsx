import { LeftSidebar } from "@/components/layouts/left-sidebar";
import Navbar from "@/components/layouts/navbar";
import { getSessionUser } from "@/lib/auth";

export default async function CoreGroupLayout({ children }: LayoutProps<"/">) {
  const user = await getSessionUser();
  return (
    <>
      <Navbar />
      <div className="mx-auto flex max-w-300 gap-8 px-4 pb-16 pt-2">
        <LeftSidebar showCta={!user} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  );
}
