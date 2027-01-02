import { Detail, pageMeta } from "@/components/Directory";

export const metadata = pageMeta(4, true);

export default function Page() {
  return <Detail ar={true} i={4} />;
}
