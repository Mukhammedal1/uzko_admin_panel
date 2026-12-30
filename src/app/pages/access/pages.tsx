import { PagesList } from "@/features/access/PagesList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <PagesList />;
Page.getLayout = getDefaultLayout;
export default Page;
