import { Camera, Car, FileText, Wrench } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { vehicles } from "@/lib/data";

export default function NewPostPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl space-y-8 py-8">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Create</p>
          <h1 className="mt-3 text-5xl font-semibold">先选择车辆，再发布内容。</h1>
        </div>
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <Car className="h-5 w-5" />
            <h2 className="text-xl font-semibold">来自哪辆车</h2>
          </div>
          <div className="mt-5 grid gap-3">
            {vehicles.map((vehicle, index) => (
              <div key={vehicle.id} className="flex items-center justify-between rounded-2xl border p-4">
                <div>
                  <p className="font-medium">{vehicle.name}</p>
                  <p className="text-sm text-muted-foreground">{vehicle.brand} {vehicle.model}</p>
                </div>
                <div className={index === 0 ? "h-3 w-3 rounded-full bg-foreground" : "h-3 w-3 rounded-full border"} />
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold">内容类型</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { label: "图文动态", icon: Camera },
              { label: "改装记录", icon: Wrench },
              { label: "保养记录", icon: FileText }
            ].map((item) => (
              <button key={item.label} className="flex items-center gap-3 rounded-2xl border p-4 text-left transition hover:bg-muted">
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </Card>
        <Button className="w-full">进入编辑器</Button>
      </section>
    </PageShell>
  );
}
