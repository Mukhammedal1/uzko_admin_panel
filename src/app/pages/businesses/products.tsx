import { BusinessProductsList } from "@/features/business-products/BusinessProductsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <BusinessProductsList />;
Page.getLayout = getDefaultLayout;
export default Page;
