import { CalendarDays, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EventsPage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Events</p>
          <h1 className="mt-3 text-5xl font-semibold">跑山、赛道、聚会和品牌活动。</h1>
        </div>
        {["莫干山晨跑", "天马赛道日", "周五洗车夜"].map((event) => (
          <Card key={event} className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{event}</h2>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" /> 周六 08:30</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> 模糊位置公开</span>
              </div>
            </div>
            <Button>报名</Button>
          </Card>
        ))}
      </section>
    </PageShell>
  );
}
