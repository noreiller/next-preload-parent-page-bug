import { FunctionComponent } from "react";
import Link from "next/link";

const Page: FunctionComponent = async () => {
  return (
    <>
      <h2>Child page</h2>
      <p>
        <Link href="/">back to home page</Link>
      </p>
    </>
  );
};

export default Page;

export const revalidate = 0;
