import { ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { VehicleCard } from "@/components/garage/vehicle-card";
import { Card } from "@/components/ui/card";
import { vehicles } from "@/lib/data";

export default function MarketPage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Trusted Market</p>
          <h1 className="mt-3 text-5xl font-semibold">从 Garage 出售，而不是从表格出售。</h1>
          <p className="mt-4 text-muted-foreground">
            每辆车的保养、改装、事故声明、公开动态、照片和视频都会成为可信交易记录。
          </p>
        </div>
        <Card className="grid gap-4 p-6 md:grid-cols-3">
          {["完整保养历史", "公开改装清单", "车辆成长时间线"].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </Card>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
