import { Home } from "@/app/_components/Home";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("home", true);
export default function Page() {
  return (
    <PageFrame page="home" it={true}>
      <Home it={true} />
    </PageFrame>
  );
}
