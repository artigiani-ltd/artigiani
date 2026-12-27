import { AboutPage } from "@/app/about/AboutPage";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("about", true);
export default function Page() {
  return (
    <PageFrame page="about" it={true}>
      <AboutPage it={true} />
    </PageFrame>
  );
}
