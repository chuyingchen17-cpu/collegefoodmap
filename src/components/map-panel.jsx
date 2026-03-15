import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function MapPanel({ restaurants, activeId, activeScenario, selectedRestaurant, onSelect, onOpenDetail }) {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;
    instanceRef.current = L.map(mapRef.current, { zoomControl: false }).setView([23.064, 113.399], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(instanceRef.current);
    layerRef.current = L.layerGroup().addTo(instanceRef.current);
  }, []);

  useEffect(() => {
    if (!instanceRef.current || !layerRef.current) return;
    layerRef.current.clearLayers();

    restaurants.forEach((item, index) => {
      const lat = 23.058 + index * 0.0024;
      const lng = 113.392 + (index % 3) * 0.0045;
      const selected = item.id === activeId;
      const marker = L.circleMarker([lat, lng], {
        radius: selected ? 11 : 8,
        color: "#fff",
        weight: 2,
        fillColor: selected ? "#111111" : "#ff7a18",
        fillOpacity: 1,
      }).addTo(layerRef.current);
      marker.bindTooltip(item.name, { direction: "top" });
      marker.on("click", () => onSelect(item.id));
    });
  }, [restaurants, activeId, onSelect]);

  return (
    <Card className="overflow-hidden bg-white/82">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>大学城地图探索</CardTitle>
            <CardDescription>右侧主地图承载聚合点、热门商家浮层和当前选中状态。</CardDescription>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-stone-500">
            <Badge className="bg-orange-100 text-orange-700">{activeScenario === "group" ? "聚餐热区" : "热门匹配"}</Badge>
            <Badge className="bg-stone-100 text-stone-700">地图联动</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div ref={mapRef} className="h-[460px] rounded-[24px] border border-stone-200" />
        <div className="grid gap-4 xl:grid-cols-[1fr_280px]">
          <div className="rounded-[24px] border border-stone-200 bg-stone-50/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">热门商家浮层</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {restaurants.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className="rounded-[20px] border border-stone-200 bg-white px-4 py-3 text-left"
                >
                  <p className="font-medium text-stone-900">{item.name}</p>
                  <p className="mt-1 text-sm text-stone-500">{item.queue}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge>{item.finalPrice} RMB</Badge>
                    <Badge className="bg-stone-100 text-stone-700">{item.distance}</Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-stone-950 p-4 text-stone-50">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-400">当前选中</p>
            <p className="mt-2 text-xl font-semibold">{selectedRestaurant?.name ?? "暂无店铺"}</p>
            <p className="mt-2 text-sm leading-6 text-stone-200">
              {selectedRestaurant?.summary.fit ?? "先从左侧列表或地图点位选中一家店。"}
            </p>
            {selectedRestaurant ? (
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge className="bg-white/10 text-stone-50">{selectedRestaurant.distance}</Badge>
                <Badge className="bg-white/10 text-stone-50">{selectedRestaurant.finalPrice} RMB</Badge>
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white text-stone-900 hover:bg-stone-100"
                  onClick={onOpenDetail}
                >
                  看详情
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
