import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { FeedTabs } from "@/components/feed/feed-tabs";
import { PostCard } from "@/components/feed/post-card";
import { VehicleCard } from "@/components/garage/vehicle-card";
import { BrandCard } from "@/components/brand/brand-card";
import { brands, feedPosts, vehicles } from "@/lib/data";

export default function HomePage() {
  return (
    <PageShell>
      <section className="grid gap-8 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Digital Garage</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-none sm:text-7xl">
            记录每一辆车的一生。
          </h1>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">
            GarageX 让车辆拥有自己的数字身份。动态、改装、保养、旅行和交易记录都围绕车沉淀。
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/garage">
                创建 Garage <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/search">
                <Search className="h-4 w-4" /> 搜索车辆
              </Link>
            </Button>
          </div>
        </div>
        <VehicleCard vehicle={vehicles[0]} />
      </section>

      <section className="space-y-5 py-8">
        <FeedTabs />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {feedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="space-y-5 py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Brand Center</p>
            <h2 className="mt-2 text-3xl font-semibold">热门品牌</h2>
          </div>
          <Button asChild variant="ghost">
            <Link href="/brands/porsche">查看排行</Link>
          </Button>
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
