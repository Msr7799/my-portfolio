import { Detail, pageMeta } from "@/components/Directory";

export const metadata = pageMeta(1, false);

export default function Page() {
  return <Detail ar={false} i={1} />;
}
