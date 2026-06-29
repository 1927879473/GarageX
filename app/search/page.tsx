import { Search } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { BrandCard } from "@/components/brand/brand-card";
import { VehicleCard } from "@/components/garage/vehicle-card";
import { brands, vehicles } from "@/lib/data";

export default function SearchPage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <div>
          <h1 className="text-5xl font-semibold">搜索</h1>
          <div className="mt-6 flex h-14 items-center gap-4 rounded-full border bg-card px-5">
            <Search className="h-5 w-5 text-muted-foreground" />
            <span className="text-muted-foreground">品牌、车型、车主、Garage、帖子</span>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
