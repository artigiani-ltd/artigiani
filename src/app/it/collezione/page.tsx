import { ProductsPage } from "@/app/products/ProductsPage";
import { pageMetadata } from "@/app/constants/site-metadata";
import { PageFrame } from "@/app/_components/PageFrame";
export const metadata = pageMetadata("products", true);
export default function Page() {
  return (
    <PageFrame page="products" it={true}>
      <ProductsPage it={true} />
    </PageFrame>
  );
}
