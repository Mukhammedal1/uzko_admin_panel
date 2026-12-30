import { LoginForm } from "@/features/auth/LoginForm";
import { getAuthLayout } from "@/layouts/AuthLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <LoginForm />;
Page.getLayout = getAuthLayout;
export default Page;
