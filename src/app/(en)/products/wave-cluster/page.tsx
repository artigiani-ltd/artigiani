import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
import { ArtworkPage } from "@/app/products/ArtworkPage";
const slug = "wave-cluster";
const it = false;
export const metadata = pageMetadata(slug, it);
export default function Page() {
  return (
    <PageFrame it={it} page={slug}>
      <ArtworkPage it={it} slug={slug} />
    </PageFrame>
  );
}
