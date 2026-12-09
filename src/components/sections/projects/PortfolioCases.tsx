import type { PortfolioCase } from "@/types/content";
import { CaseFeature } from "./CaseFeature";
import { CaseGallery } from "./CaseGallery";
import { CaseSequence } from "./CaseSequence";
import { CaseSplit } from "./CaseSplit";
import { CaseTechnical } from "./CaseTechnical";

/** 사례별 layout 값에 따라 서로 다른 편집 레이아웃으로 렌더링한다 */
export function PortfolioCases({ cases }: { cases: PortfolioCase[] }) {
  return (
    <>
      {cases.map((c, i) => {
        switch (c.layout) {
          case "feature":
            return <CaseFeature key={c.id} c={c} index={i} />;
          case "split":
            return <CaseSplit key={c.id} c={c} index={i} />;
          case "technical":
            return <CaseTechnical key={c.id} c={c} index={i} />;
          case "sequence":
            return <CaseSequence key={c.id} c={c} index={i} />;
          case "gallery":
            return <CaseGallery key={c.id} c={c} index={i} />;
        }
      })}
    </>
  );
}
