import type { Metadata } from "next";
import Link from "next/link";
import { Intro } from "@/components/shared/Intro";
import { SnoopingScript } from "@/components/shared/SnoopingScript";
import { notFound, snooping } from "@/models/errors";

const { title, text, link } = notFound;

export const metadata: Metadata = { title };

export default function NotFound() {
  return (
    <>
      <Intro title={title} text={text}>
        <p>
          <Link href="/">{link}</Link>
        </p>
      </Intro>
      <SnoopingScript greetings={snooping} />
    </>
  );
}
