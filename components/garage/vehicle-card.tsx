import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Vehicle } from "@/types/domain";

const statusLabel = {
  current: "当前车辆",
  previous: "曾拥有",
  dream: "梦想车辆",
  planned: "计划购买"
};

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/vehicles/${vehicle.slug}`} className="group block">
        <div className="relative aspect-[16/11] overflow-hidden bg-muted">
          <Image src={vehicle.coverImage} alt={vehicle.name} fill className="object-cover transition duration-700 group-hover:scale-105" />
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">{vehicle.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {vehicle.year} {vehicle.brand} {vehicle.model}
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>{statusLabel[vehicle.status]}</Badge>
            <Badge>{vehicle.mileage}</Badge>
            <Badge>{vehicle.power}</Badge>
          </div>
        </div>
      </Link>
    </Card>
  );
}
