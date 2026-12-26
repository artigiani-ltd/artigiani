import { ContactPage } from "@/app/contact/ContactPage";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("contact", false);
export default function Page() {
  return (
    <PageFrame page="contact" it={false}>
      <ContactPage it={false} />
    </PageFrame>
  );
}
