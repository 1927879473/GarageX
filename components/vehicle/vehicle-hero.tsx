import Image from "next/image";
import Link from "next/link";
import { Gauge, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Vehicle } from "@/types/domain";

export function VehicleHero({ vehicle }: { vehicle: Vehicle }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-muted">
        <Image
          src={vehicle.coverImage}
          alt={vehicle.name}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10">
          <p className="text-sm uppercase tracking-[0.24em] text-white/70">{vehicle.brand}</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">{vehicle.name}</h1>
          <p className="mt-4 max-w-xl text-white/75">
            {vehicle.year} {vehicle.model} · {vehicle.color} · {vehicle.mileage}
          </p>
        </div>
      </div>
      <Card className="flex flex-col justify-between p-6 sm:p-8">
        <div className="space-y-8">
          <div>
            <p className="text-sm text-muted-foreground">Digital Garage ID</p>
            <h2 className="mt-2 text-3xl font-semibold">{vehicle.slug.toUpperCase()}</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat icon={<Users className="h-4 w-4" />} label="粉丝" value={vehicle.stats.followers.toLocaleString()} />
            <Stat icon={<Heart className="h-4 w-4" />} label="获赞" value={vehicle.stats.likes.toLocaleString()} />
            <Stat icon={<Gauge className="h-4 w-4" />} label="动态" value={vehicle.stats.posts.toString()} />
          </div>
          <div className="grid gap-3 text-sm">
            <Spec label="发动机" value={vehicle.engine} />
            <Spec label="变速箱" value={vehicle.transmission} />
            <Spec label="马力" value={vehicle.power} />
            <Spec label="扭矩" value={vehicle.torque} />
          </div>
        </div>
        <div className="mt-8 flex gap-3">
          <Button className="flex-1">关注车辆</Button>
          <Button asChild className="flex-1" variant="outline">
            <Link href={`/profile/${vehicle.owner.username}`}>车主主页</Link>
          </Button>
        </div>
      </Card>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted p-4">
      <div className="text-muted-foreground">{icon}</div>
      <p className="mt-3 text-lg font-semibold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b pb-3">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
