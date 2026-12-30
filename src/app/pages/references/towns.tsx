import { TownsList } from "@/features/reference/TownsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <TownsList />;
Page.getLayout = getDefaultLayout;
export default Page;
