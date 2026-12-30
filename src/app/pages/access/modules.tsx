import { ModulesList } from "@/features/access/ModulesList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <ModulesList />;
Page.getLayout = getDefaultLayout;
export default Page;
