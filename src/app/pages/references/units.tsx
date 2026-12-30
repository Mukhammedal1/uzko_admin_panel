import { UnitsList } from "@/features/reference/UnitsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <UnitsList />;
Page.getLayout = getDefaultLayout;
export default Page;
