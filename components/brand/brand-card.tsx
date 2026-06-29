import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Brand } from "@/types/domain";

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/brands/${brand.slug}`} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image src={brand.heroImage} alt={brand.name} fill className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-semibold">{brand.name}</h3>
              <ArrowUpRight className="h-5 w-5" />
            </div>
            <p className="mt-2 text-sm text-white/70">
              {brand.vehicles.toLocaleString()} 车辆 · {brand.garages.toLocaleString()} Garage
            </p>
          </div>
        </div>
      </Link>
    </Card>
  );
}
