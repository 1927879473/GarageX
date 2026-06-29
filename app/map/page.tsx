import { MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MapPage() {
  return (
    <PageShell>
      <section className="grid gap-6 py-8 lg:grid-cols-[0.65fr_0.35fr]">
        <div className="relative min-h-[620px] overflow-hidden rounded-[2rem] border bg-muted">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:56px_56px]" />
          <div className="absolute left-[28%] top-[34%] h-8 w-8 rounded-full bg-foreground ring-8 ring-foreground/10" />
          <div className="absolute left-[62%] top-[52%] h-8 w-8 rounded-full bg-foreground ring-8 ring-foreground/10" />
          <div className="absolute left-[48%] top-[24%] h-8 w-8 rounded-full bg-foreground ring-8 ring-foreground/10" />
          <div className="absolute bottom-6 left-6 right-6 rounded-3xl border bg-background/80 p-5 backdrop-blur">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> 位置已模糊到 1.2 km 网格，保护车主隐私
            </p>
          </div>
        </div>
        <Card className="h-fit p-6">
          <h1 className="text-3xl font-semibold">附近</h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {["车辆", "Garage", "活动", "车友"].map((item, index) => (
              <Badge key={item} className={index === 0 ? "border-foreground bg-foreground text-background" : ""}>
                {item}
              </Badge>
            ))}
          </div>
          <div className="mt-8 space-y-5">
            {["Midnight RS6", "Porsche Sunday Run", "Avant Collective"].map((item) => (
              <div key={item} className="border-b pb-5">
                <h2 className="font-medium">{item}</h2>
                <p className="mt-1 text-sm text-muted-foreground">约 2 km 内 · 精确位置隐藏</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageShell>
  );
}
