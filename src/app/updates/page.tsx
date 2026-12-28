import { Intro } from "@/components/shared/Intro";
import { UpdateDays } from "@/components/updates/UpdateDays";
import { pageMetadata } from "@/lib/metadata";
import { getUpdates, updatesPage } from "@/models/updates";

export const metadata = pageMetadata(updatesPage);

export default async function UpdatesPage() {
  return (
    <>
      <Intro title={updatesPage.title} text={updatesPage.intro} />
      <UpdateDays days={await getUpdates()} />
    </>
  );
}
