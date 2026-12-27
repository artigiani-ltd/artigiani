import { SiteLayout } from "@/app/_components/SiteLayout";
import { siteMetadata } from "@/app/constants/site-metadata";
export const metadata = siteMetadata;
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout it={false}>{children}</SiteLayout>;
}
