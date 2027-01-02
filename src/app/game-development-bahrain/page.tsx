import { Detail, pageMeta } from "@/components/Directory";

export const metadata = pageMeta(2, false);

export default function Page() {
  return <Detail ar={false} i={2} />;
}
