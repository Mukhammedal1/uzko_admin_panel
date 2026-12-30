import { BusinessesList } from "@/features/business/BusinessesList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <BusinessesList />;
Page.getLayout = getDefaultLayout;
export default Page;
