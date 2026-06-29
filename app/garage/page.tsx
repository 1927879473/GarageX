import { PageShell } from "@/components/layout/page-shell";
import { VehicleCard } from "@/components/garage/vehicle-card";
import { Button } from "@/components/ui/button";
import { vehicles } from "@/lib/data";

export default function GaragePage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Kai's Garage</p>
            <h1 className="mt-3 text-5xl font-semibold">3 辆车，86 条记录</h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              当前车辆、曾拥有车辆、梦想车辆和计划购买都会以独立车辆身份沉淀。
            </p>
          </div>
          <Button>添加车辆</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
