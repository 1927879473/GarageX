import Image from "next/image";
import { PageShell } from "@/components/layout/page-shell";
import { BrandCard } from "@/components/brand/brand-card";
import { PostCard } from "@/components/feed/post-card";
import { Badge } from "@/components/ui/badge";
import { brands, feedPosts } from "@/lib/data";

export default function BrandPage() {
  const brand = brands[0];

  return (
    <PageShell>
      <section className="relative min-h-[460px] overflow-hidden rounded-[2rem] bg-muted">
        <Image src={brand.heroImage} alt={brand.name} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white sm:p-12">
          <p className="text-sm uppercase tracking-[0.24em] text-white/65">Brand Center</p>
          <h1 className="mt-3 text-6xl font-semibold">{brand.name}</h1>
          <p className="mt-4 max-w-xl text-white/75">车型、车友、热门动态、热门 Garage 和排行榜都在一个品牌空间里。</p>
        </div>
      </section>
      <section className="grid gap-8 py-10 lg:grid-cols-[0.35fr_0.65fr]">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">热门车型</h2>
          {["911", "Taycan", "Cayenne", "Panamera", "718"].map((model) => (
            <div key={model} className="flex items-center justify-between border-b py-4">
              <span>{model}</span>
              <Badge>进入车型</Badge>
            </div>
          ))}
        </div>
        <div className="space-y-5">
          <h2 className="text-2xl font-semibold">热门动态</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {feedPosts.slice(0, 2).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {brands.map((item) => (
          <BrandCard key={item.slug} brand={item} />
        ))}
      </section>
    </PageShell>
  );
}
