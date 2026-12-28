import type { Metadata } from "next";
import Link from "next/link";
import { Intro } from "@/components/shared/Intro";
import { site } from "@/models/site";

const { title, text, link } = site.notFound;

export const metadata: Metadata = { title };

export default function NotFound() {
  return (
    <Intro title={title} text={text}>
      <p>
        <Link href="/">{link}</Link>
      </p>
    </Intro>
  );
}
