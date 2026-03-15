import { useEffect, useMemo, useState } from "react";
import { Search, Sparkles, Clock3, WalletCards, MoonStar, Users2 } from "lucide-react";
import { campuses, recommended, scenarioChips } from "@/data/restaurants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPanel } from "@/components/map-panel";
import { RestaurantDialog } from "@/components/restaurant-dialog";

const scenarioIcons = {
  quick: Clock3,
  budget: WalletCards,
  late: MoonStar,
  group: Users2,
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [activeScenario, setActiveScenario] = useState("quick");
  const [searchQuery, setSearchQuery] = useState("");
  const [budget, setBudget] = useState([35]);
  const [distance, setDistance] = useState([10]);
  const [takeawayOnly, setTakeawayOnly] = useState(true);
  const [openNow, setOpenNow] = useState(true);
  const [cuisine, setCuisine] = useState("全部");
  const [selectedId, setSelectedId] = useState(recommended[0].id);
  const [detailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    const presets = {
      quick: { budget: [28], distance: [8], takeawayOnly: true, cuisine: "快餐" },
      budget: { budget: [22], distance: [10], takeawayOnly: true, cuisine: "全部" },
      late: { budget: [32], distance: [12], takeawayOnly: true, cuisine: "全部" },
      group: { budget: [52], distance: [15], takeawayOnly: false, cuisine: "火锅" },
    };
    const next = presets[activeScenario];
    setBudget(next.budget);
    setDistance(next.distance);
    setTakeawayOnly(next.takeawayOnly);
    setCuisine(next.cuisine);
  }, [activeScenario]);

  const filtered = useMemo(() => {
    const scored = recommended.filter((item) => {
      const minutes = getDistanceMinutes(item.distance);
      if (item.finalPrice > budget[0]) return false;
      if (minutes > distance[0]) return false;
      if (takeawayOnly && !item.takeaway) return false;
      if (openNow && !item.open) return false;
      if (cuisine !== "全部" && item.spicy !== cuisine && item.cuisine !== cuisine) return false;
      if (searchQuery) {
        const haystack = [item.name, item.campus, item.area, item.cuisine, item.spicy, ...item.tags, ...item.dishes].join(" ").toLowerCase();
        if (!haystack.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });

    return scored.sort((a, b) => scoreByScenario(b, activeScenario) - scoreByScenario(a, activeScenario));
  }, [budget, distance, takeawayOnly, openNow, cuisine, searchQuery, activeScenario]);

  const selectedRestaurant = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? recommended[0];
  const heroRecommendations = filtered.slice(0, 3);

  useEffect(() => {
    if (selectedRestaurant?.id !== selectedId) {
      setSelectedId(selectedRestaurant?.id ?? recommended[0].id);
    }
  }, [selectedRestaurant, selectedId]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,141,60,0.16),transparent_26%),radial-gradient(circle_at_top_right,rgba(56,103,255,0.14),transparent_22%),linear-gradient(180deg,#fcf7f2_0%,#f4ebde_56%,#f8f1e8_100%)] text-stone-900">
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-6 px-4 py-4 md:px-5">
        <HeroSection activeScenario={activeScenario} setActiveScenario={setActiveScenario} />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-5">
          <TabsList className="bg-white/70">
            <TabsTrigger value="home">首页</TabsTrigger>
            <TabsTrigger value="map">地图页</TabsTrigger>
            <TabsTrigger value="detail">详情结构</TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-6">
            <Card className="overflow-hidden">
              <CardContent className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
                    <Sparkles className="h-4 w-4" />
                    不是“搜附近”，而是“帮你现在决定吃什么”
                  </div>
                  <div className="space-y-3">
                    <h1 className="max-w-[10ch] text-4xl font-semibold leading-none text-stone-950 md:text-6xl">
                      校味雷达
                    </h1>
                    <p className="max-w-2xl text-sm leading-7 text-stone-600 md:text-base">
                      把首页收缩成真正高频的学生入口：先搜位置，再点场景，再让 AI 给出 3 个答案。
                    </p>
                  </div>

                  <div className="grid gap-3 rounded-[26px] border border-stone-200 bg-white/80 p-4 md:grid-cols-[1fr_auto]">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                      <Input
                        className="border-0 bg-stone-50 pl-10 text-base"
                        placeholder="搜索：学校 / 宿舍区 / 教学楼"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                      />
                    </div>
                    <Button size="lg" className="min-w-[140px]" onClick={() => setActiveTab("map")}>
                      开始探索
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">场景入口</p>
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                      {scenarioChips.map((chip) => {
                        const Icon = scenarioIcons[chip.id];
                        const active = chip.id === activeScenario;
                        return (
                          <button
                            key={chip.id}
                            onClick={() => {
                              setActiveScenario(chip.id);
                              setActiveTab("map");
                            }}
                            className={`rounded-[24px] border p-4 text-left transition ${
                              active
                                ? "border-stone-950 bg-stone-950 text-stone-50"
                                : "border-stone-200 bg-white/80 text-stone-900"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                            <p className="mt-8 text-lg font-semibold">{chip.label}</p>
                            <p className={`mt-2 text-sm ${active ? "text-stone-300" : "text-stone-500"}`}>
                              一键切到最常见的校园就餐场景。
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <Card className="bg-stone-950 text-stone-50 shadow-none">
                  <CardHeader>
                    <CardTitle className="text-stone-50">今日推荐</CardTitle>
                    <CardDescription className="text-stone-400">AI 按当前场景帮你选 3 家</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {heroRecommendations.map((item, index) => (
                      <div
                        key={item.id}
                        className="rounded-[24px] border border-stone-800 bg-stone-900/80 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm text-stone-400">TOP {index + 1}</p>
                            <p className="mt-1 text-lg font-semibold text-stone-50">{item.name}</p>
                            <p className="mt-1 text-sm text-stone-400">{item.summary.fit}</p>
                          </div>
                          <Badge className="bg-orange-500/20 text-orange-200">{item.finalPrice} RMB</Badge>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <Button
                            variant="secondary"
                            className="bg-white/10 text-stone-50 hover:bg-white/15"
                            onClick={() => {
                              setSelectedId(item.id);
                              setActiveTab("map");
                            }}
                          >
                            在地图中查看
                          </Button>
                          <Button
                            variant="outline"
                            className="border-white/15 bg-transparent text-stone-50 hover:bg-white/10"
                            onClick={() => {
                              setSelectedId(item.id);
                              setDetailOpen(true);
                            }}
                          >
                            看详情
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="map" className="space-y-6">
            <Card className="overflow-hidden bg-white/78">
              <CardContent className="space-y-5 p-5">
                <div className="grid gap-3 rounded-[26px] border border-stone-200 bg-stone-50/80 p-4 xl:grid-cols-[1.15fr_1fr_1fr_1fr_auto_auto]">
                  <div className="rounded-[22px] border border-stone-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-stone-400" />
                      <Input
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        className="h-8 border-0 bg-transparent px-0"
                        placeholder="学校 / 宿舍区 / 教学楼 / 菜名"
                      />
                    </div>
                  </div>
                  <TopFilter title="预算" value={`${budget[0]} RMB`}>
                    <Slider value={budget} onValueChange={setBudget} max={80} min={15} step={1} />
                  </TopFilter>
                  <TopFilter title="距离" value={`${distance[0]} 分钟`}>
                    <Slider value={distance} onValueChange={setDistance} max={20} min={3} step={1} />
                  </TopFilter>
                  <div className="rounded-[22px] border border-stone-200 bg-white px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">口味</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["全部", "快餐", "重辣", "轻食", "火锅"].map((item) => (
                        <button key={item} onClick={() => setCuisine(item)}>
                          <Badge className={cuisine === item ? "bg-stone-950 text-stone-50" : ""}>{item}</Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                  <TopSwitch title="是否外卖" checked={takeawayOnly} onCheckedChange={setTakeawayOnly} />
                  <TopSwitch title="当前营业" checked={openNow} onCheckedChange={setOpenNow} />
                </div>

                <div className="grid gap-5 xl:grid-cols-[440px_minmax(0,1fr)]">
                  <div className="space-y-4 rounded-[28px] border border-stone-200 bg-white/82 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">餐厅列表</p>
                        <h2 className="mt-2 text-2xl font-semibold text-stone-950">按当前筛选排序</h2>
                      </div>
                      <Badge className="bg-stone-100 text-stone-700">{filtered.length} 家匹配</Badge>
                    </div>

                    <div className="space-y-3">
                      {filtered.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className={`flex w-full gap-4 rounded-[24px] border p-3 text-left transition ${
                            item.id === selectedRestaurant.id
                              ? "border-stone-950 bg-stone-950 text-stone-50"
                              : "border-stone-200 bg-stone-50/70 text-stone-900 hover:bg-white"
                          }`}
                        >
                          <img src={item.image} alt={item.name} className="h-24 w-24 rounded-[20px] object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-base font-semibold">{item.name}</p>
                                <p className={`text-sm ${item.id === selectedRestaurant.id ? "text-stone-300" : "text-stone-500"}`}>
                                  {item.campus} · {item.area}
                                </p>
                              </div>
                              <Badge className={item.id === selectedRestaurant.id ? "bg-white/10 text-stone-50" : "bg-white"}>
                                {item.finalPrice} RMB
                              </Badge>
                            </div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <Badge className={item.id === selectedRestaurant.id ? "bg-white/10 text-stone-50" : ""}>{item.distance}</Badge>
                              <Badge className={item.id === selectedRestaurant.id ? "bg-white/10 text-stone-50" : ""}>{item.queue}</Badge>
                              <Badge className={item.id === selectedRestaurant.id ? "bg-white/10 text-stone-50" : ""}>{item.cuisine}</Badge>
                            </div>
                            <div className="mt-4 flex gap-2">
                              <Button
                                size="sm"
                                variant={item.id === selectedRestaurant.id ? "secondary" : "outline"}
                                className={item.id === selectedRestaurant.id ? "" : "bg-white"}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setSelectedId(item.id);
                                }}
                              >
                                选中
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className={item.id === selectedRestaurant.id ? "text-stone-50 hover:bg-white/10 hover:text-stone-50" : ""}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setSelectedId(item.id);
                                  setDetailOpen(true);
                                }}
                              >
                                看详情
                              </Button>
                            </div>
                          </div>
                        </button>
                      ))}
                      {!filtered.length && (
                        <div className="rounded-[24px] border border-dashed border-stone-300 bg-stone-50 p-5 text-sm text-stone-500">
                          当前筛选没有匹配结果。建议放宽预算、距离，或切换场景。
                        </div>
                      )}
                    </div>
                  </div>

                  <MapPanel
                    restaurants={filtered}
                    activeId={selectedRestaurant.id}
                    activeScenario={activeScenario}
                    selectedRestaurant={selectedRestaurant}
                    onSelect={setSelectedId}
                    onOpenDetail={() => setDetailOpen(true)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="detail">
            <Card>
              <CardHeader>
                <CardTitle>详情页结构</CardTitle>
                <CardDescription>头图、价格、评论摘要、学生标签、招牌菜和“适合谁去吃”。</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button onClick={() => setDetailOpen(true)}>打开当前店铺详情</Button>
                <Badge className="bg-orange-100 text-orange-700">Dialog 承载详情</Badge>
                <Badge>当前已改成“选中”和“看详情”分离</Badge>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <RestaurantDialog
        restaurant={selectedRestaurant}
        open={detailOpen && Boolean(selectedRestaurant)}
        onOpenChange={(open) => {
          setDetailOpen(open);
        }}
      />
    </div>
  );
}

function HeroSection({ activeScenario, setActiveScenario }) {
  return (
    <Card className="overflow-hidden bg-white/70">
      <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">Campus Food Decision Map</p>
          <p className="mt-2 text-2xl font-semibold text-stone-950 md:text-3xl">校味雷达</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {campuses.map((item) => (
            <Badge key={item} className="bg-white text-stone-700">{item}</Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {scenarioChips.map((chip) => {
            const Icon = scenarioIcons[chip.id];
            return (
              <button
                key={chip.id}
                onClick={() => setActiveScenario(chip.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                  activeScenario === chip.id ? "bg-stone-950 text-stone-50" : "bg-white text-stone-700"
                }`}
              >
                <Icon className="h-4 w-4" />
                {chip.label}
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function getDistanceMinutes(value) {
  const match = value.match(/(\d+)/);
  return match ? Number(match[1]) : 99;
}

function scoreByScenario(item, scenario) {
  const scores = {
    quick: Number(item.finalPrice <= 30) + Number(getDistanceMinutes(item.distance) <= 8) + Number(item.spicy === "快餐"),
    budget: Number(item.finalPrice <= 25) + Number(item.tags.some((tag) => /预算|便宜|快/.test(tag))),
    late: Number(/夜|晚/.test(item.queue + item.summary.fit + item.tags.join(" "))) + Number(item.takeaway),
    group: Number(/聚|社团|多人/.test(item.summary.fit + item.tags.join(" "))) + Number(item.finalPrice <= 50),
  };
  return scores[scenario] ?? 0;
}

function TopFilter({ label, title, value, children }) {
  const heading = title ?? label;
  return (
    <div className="rounded-[22px] border border-stone-200 bg-white px-4 py-3">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">{heading}</p>
        <p className="text-sm font-medium text-stone-800">{value}</p>
      </div>
      {children}
    </div>
  );
}

function TopSwitch({ title, checked, onCheckedChange }) {
  return (
    <div className="rounded-[22px] border border-stone-200 bg-white px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">{title}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-stone-700">{checked ? "开启" : "关闭"}</span>
        <Switch checked={checked} onCheckedChange={onCheckedChange} />
      </div>
    </div>
  );
}
