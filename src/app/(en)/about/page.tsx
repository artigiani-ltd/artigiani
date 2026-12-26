import { AboutPage } from "@/app/about/AboutPage";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("about", false);
export default function Page() {
  return (
    <PageFrame page="about" it={false}>
      <AboutPage it={false} />
    </PageFrame>
  );
}
