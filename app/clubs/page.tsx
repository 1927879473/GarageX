import { CalendarDays, MapPin, Users } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const clubs = [
  { name: "Porsche Sunday Run", type: "品牌俱乐部", city: "上海", members: 1240 },
  { name: "Bay Area EV Night", type: "地区俱乐部", city: "深圳", members: 860 },
  { name: "Avant Collective", type: "车型俱乐部", city: "杭州", members: 540 }
];

export default function ClubsPage() {
  return (
    <PageShell>
      <section className="space-y-8 py-8">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Clubs</p>
          <h1 className="mt-3 text-5xl font-semibold">品牌、地区和路线组成真实车友关系。</h1>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {clubs.map((club) => (
            <Card key={club.name} className="p-6">
              <Badge>{club.type}</Badge>
              <h2 className="mt-6 text-2xl font-semibold">{club.name}</h2>
              <div className="mt-8 space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {club.city}</p>
                <p className="flex items-center gap-2"><Users className="h-4 w-4" /> {club.members} 成员</p>
                <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> 本周有活动</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
