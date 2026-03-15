# 大学城美食地图

一个面向高校联盟学生的美食发现网页应用 MVP。

## 已实现

- 多校园切换
- 学生场景筛选
- Decision Mode 决策模式
- Food Mood Lens 情绪标签
- Campus Heat Timeline 热度时段
- Budget Path 预算步行圈
- 收藏与详情面板

## 运行方式

这是一个轻量静态前端项目，直接打开 `index.html` 即可预览。

说明：

- 页面主体无需构建工具
- 真实地图底图依赖 Leaflet CDN 和 OpenStreetMap
- 商铺图片使用远程图片地址，因此预览时需要联网

如果你想用本地静态服务启动，可以在项目目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 文件结构

- `index.html`: 页面结构
- `styles.css`: 视觉样式与响应式布局
- `data.js`: 校园与餐厅种子数据
- `app.js`: 交互逻辑、筛选、推荐与收藏
- `openspec/`: 产品规格与实现规划
