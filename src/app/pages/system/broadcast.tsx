import { BroadcastForm } from "@/features/broadcast/BroadcastForm";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <BroadcastForm />;
Page.getLayout = getDefaultLayout;
export default Page;
