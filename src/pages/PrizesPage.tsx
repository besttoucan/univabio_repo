import { PageHeader } from "../components/PageHeader";
import { PageShell } from "../components/PageShell";
import { Prizes } from "../components/Prizes";
import { Sponsors } from "../components/Sponsors";

export function PrizesPage() {
  return (
    <PageShell current="/prizes/">
      <PageHeader
        kicker="Every participant credited, 104 winners"
        title="Prizes"
        lede="$100,000 in prizes raised. None of it is cash: every prize is a credit, a scholarship credit, a subscription, a license, or a domain."
      />
      <Prizes index="01" />
      <Sponsors index="02" />
    </PageShell>
  );
}
