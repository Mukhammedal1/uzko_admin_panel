import { CurrenciesList } from "@/features/reference/CurrenciesList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <CurrenciesList />;
Page.getLayout = getDefaultLayout;
export default Page;
