import { Badge } from "@/components/ui/badge";

const tabs = ["推荐", "关注", "热门", "附近", "品牌", "车型", "Garage", "二手车", "俱乐部", "活动"];

export function FeedTabs() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {tabs.map((tab, index) => (
        <Badge
          key={tab}
          className={index === 0 ? "border-foreground bg-foreground text-background" : "shrink-0"}
        >
          {tab}
        </Badge>
      ))}
    </div>
  );
}
