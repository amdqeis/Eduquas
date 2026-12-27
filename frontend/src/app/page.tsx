import StudentEntryPage from "./StudentEntryPage";
import { getJsonLd } from "@/lib/seo";

// A request can redirect based on its session cookies.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <StudentEntryPage />
    </>
  );
}
