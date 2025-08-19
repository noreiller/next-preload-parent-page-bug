import { FunctionComponent } from "react";

import Script from "next/script";
import Link from "next/link";

const Page: FunctionComponent = async () => {
  return (
    <>
      <h2>Home page</h2>
      <p>
        <Link href="/child">go to child page</Link>
      </p>
      <Script data-id="home" />
    </>
  );
};

export default Page;

export const revalidate = 0;
