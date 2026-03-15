import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RestaurantDialog({ restaurant, open, onOpenChange }) {
  if (!restaurant) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-0">
        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none">
            <img src={restaurant.image} alt={restaurant.name} className="h-full min-h-[320px] w-full object-cover" />
          </div>
          <div className="space-y-6 p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">{restaurant.campus} · {restaurant.area}</p>
              <h2 className="mt-2 text-3xl font-semibold text-stone-950">{restaurant.name}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {restaurant.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Metric title="到手价" value={`${restaurant.finalPrice} RMB`} />
              <Metric title="人均" value={`${restaurant.budget} RMB`} />
              <Metric title="路程时间" value={restaurant.distance} />
            </div>

            <div className="rounded-[24px] border border-stone-200 bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">AI 评论摘要</p>
              <div className="mt-3 space-y-3 text-sm leading-6 text-stone-700">
                <p><span className="font-medium text-stone-950">大家夸：</span>{restaurant.summary.praise}</p>
                <p><span className="font-medium text-stone-950">大家吐槽：</span>{restaurant.summary.concern}</p>
              </div>
            </div>

            <div className="rounded-[24px] border border-stone-200 bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">学生标签</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {restaurant.tags.map((tag) => <Badge key={tag} className="bg-orange-50 text-orange-700">{tag}</Badge>)}
              </div>
            </div>

            <div className="rounded-[24px] border border-stone-200 bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">招牌菜</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {restaurant.dishes.map((dish) => <Badge key={dish} className="bg-stone-100 text-stone-700">{dish}</Badge>)}
              </div>
            </div>

            <div className="rounded-[24px] border border-stone-200 bg-stone-950 p-4 text-stone-50">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">适合谁去吃</p>
              <p className="mt-3 text-sm leading-6 text-stone-200">{restaurant.summary.fit}</p>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1">收藏这家</Button>
              <Button variant="outline" className="flex-1">生成分享卡片</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Metric({ title, value }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-white/80 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">{title}</p>
      <p className="mt-2 text-base font-semibold text-stone-950">{value}</p>
    </div>
  );
}
