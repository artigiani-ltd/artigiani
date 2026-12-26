import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
import { DesignPage } from "@/app/designs/DesignPage";
const slug = "hotel-reception";
const it = false;
export const metadata = pageMetadata(slug, it);
export default function Page() {
  return (
    <PageFrame it={it} page={slug}>
      <DesignPage it={it} slug={slug} />
    </PageFrame>
  );
}
