import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { VehicleHero } from "@/components/vehicle/vehicle-hero";
import { PostCard } from "@/components/feed/post-card";
import { feedPosts, timeline, vehicles } from "@/lib/data";

export default function VehiclePage() {
  const vehicle = vehicles[0];

  return (
    <PageShell>
      <VehicleHero vehicle={vehicle} />
      <section className="mt-10 grid gap-8 lg:grid-cols-[0.7fr_0.3fr]">
        <div className="space-y-5">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["概览", "动态", "照片", "视频", "改装", "保养", "时间轴", "评论"].map((item, index) => (
              <Badge key={item} className={index === 0 ? "border-foreground bg-foreground text-background" : "shrink-0"}>
                {item}
              </Badge>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {feedPosts
              .filter((post) => post.vehicle.id === vehicle.id)
              .map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
          </div>
        </div>
        <Card className="h-fit p-6">
          <h2 className="text-xl font-semibold">车辆时间线</h2>
          <div className="mt-6 space-y-6">
            {timeline.map((item) => (
              <div key={item.title} className="border-l pl-4">
                <p className="text-xs text-muted-foreground">{item.date}</p>
                <h3 className="mt-1 font-medium">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageShell>
  );
}
