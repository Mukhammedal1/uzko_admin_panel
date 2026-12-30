import { RegionsList } from "@/features/reference/RegionsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <RegionsList />;
Page.getLayout = getDefaultLayout;
export default Page;
