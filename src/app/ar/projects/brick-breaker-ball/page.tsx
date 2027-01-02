import { Detail, pageMeta } from "@/components/Directory";

export const metadata = pageMeta(3, true);

export default function Page() {
  return <Detail ar={true} i={3} />;
}
