import type { Metadata } from "next";
import Link from "next/link";
import { Intro } from "@/components/Intro";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Intro title="Page not found" text="There's nothing at this address.">
      <p>
        <Link href="/">Back to the homepage</Link>
      </p>
    </Intro>
  );
}
