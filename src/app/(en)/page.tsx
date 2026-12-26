import { Home } from "@/app/_components/Home";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("home", false);
export default function Page() {
  return (
    <PageFrame page="home" it={false}>
      <Home it={false} />
    </PageFrame>
  );
}
