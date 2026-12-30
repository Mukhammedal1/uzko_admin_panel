import type { GetServerSideProps } from "next";

import { LAYOUT_HOME_PATH } from "@/constants/layout/layout.constants";

export default function HomePage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: { destination: LAYOUT_HOME_PATH, permanent: false },
});
