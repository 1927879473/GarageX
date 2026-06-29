import { PageShell } from "@/components/layout/page-shell";
import { VehicleCard } from "@/components/garage/vehicle-card";
import { Card } from "@/components/ui/card";
import { vehicles } from "@/lib/data";

export default function ProfilePage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <Card className="p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-foreground text-2xl font-semibold text-background">
              KC
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-semibold">Kai Chen</h1>
              <p className="mt-2 text-muted-foreground">Avant 收藏者，喜欢干净的姿态和可持续的驾驶记录。</p>
              <div className="mt-5 grid max-w-lg grid-cols-3 gap-4 text-sm">
                <Stat label="粉丝" value="18.2k" />
                <Stat label="关注" value="420" />
                <Stat label="获赞" value="96.3k" />
              </div>
            </div>
          </div>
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-semibold">{value}</p>
      <p className="text-muted-foreground">{label}</p>
    </div>
  );
}
