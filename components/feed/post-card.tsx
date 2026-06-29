import Image from "next/image";
import Link from "next/link";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { FeedPost } from "@/types/domain";

export function PostCard({ post }: { post: FeedPost }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/vehicles/${post.vehicle.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={post.mediaUrl}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition duration-700 hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold leading-tight">{post.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.body}</p>
        </div>
        <Link href={`/vehicles/${post.vehicle.slug}`} className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full bg-muted">
            <Image src={post.vehicle.coverImage} alt={post.vehicle.name} fill className="object-cover" />
          </div>
          <div>
            <p className="text-sm font-medium">{post.vehicle.name}</p>
            <p className="text-xs text-muted-foreground">
              {post.vehicle.brand} {post.vehicle.model}
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-4 w-4" /> {post.likes}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-4 w-4" /> {post.comments}
          </span>
          <span className="ml-auto inline-flex items-center gap-1">
            <Bookmark className="h-4 w-4" /> {post.saved}
          </span>
        </div>
      </div>
    </Card>
  );
}
