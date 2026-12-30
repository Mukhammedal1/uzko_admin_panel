import { PermissionsList } from "@/features/access/PermissionsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <PermissionsList />;
Page.getLayout = getDefaultLayout;
export default Page;
