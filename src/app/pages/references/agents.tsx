import { AgentsList } from "@/features/reference/AgentsList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <AgentsList />;
Page.getLayout = getDefaultLayout;
export default Page;
