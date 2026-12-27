import { pageMetadata } from "@/lib/metadata";
import { ArtWall } from "@/components/ArtWall";

export const metadata = pageMetadata(
  "Drawings",
  "Drawings and digital paintings by Eder.",
  "/art/",
);

export default function ArtPage() {
  return (
    <>
      <section className="art-head">
        <div className="wrap">
          <h1 className="t-display split split-on">Drawings</h1>
          <p className="t-prose-lg art-blurb">
            Mostly characters, plus some studies and paintings. I draw these for
            fun.
          </p>
        </div>
      </section>

      <section className="section art-body" aria-label="Gallery">
        <div className="wrap">
          <div className="rule-ticked" />
          <ArtWall />
        </div>
      </section>
    </>
  );
}
