# GarageX

GarageX 是一个以“车”为核心的汽车社交平台。

产品理念是：

> 记录每一辆车的一生。

在 GarageX 中，用户不是内容的唯一中心。每一辆车都拥有独立的数字身份，也就是自己的 Digital Garage。车辆可以拥有主页、动态、照片、视频、改装记录、保养记录、时间线、粉丝、点赞和未来的交易可信记录。

这不是传统汽车论坛，也不是汽车资讯平台。GarageX 更接近一个年轻化、高质感、图片优先的汽车生活网络。

## 产品定位

GarageX 面向热爱汽车、改装、驾驶、旅行、赛道和车辆记录的年轻用户。

核心设计方向：

- 以车辆为内容主体，而不是以人为唯一主体
- 每篇动态必须绑定到某一辆车
- 每辆车都可以被关注、点赞、收藏和评论
- 每辆车的生命周期记录可以沉淀为可信资产
- 二手车交易基于真实 Garage 历史，而不是孤立的参数表
- 品牌、车型、俱乐部、活动和地图围绕车辆关系自然扩展

## 核心功能

### 首页 Feed

首页包含推荐、关注、热门、附近、品牌、车型、Garage、二手车、俱乐部和活动入口。

内容展示采用大图卡片和低信息密度设计，重点突出车辆、图片和记录本身。

### Digital Garage

每位用户都拥有自己的 Garage。

Garage 中可以管理：

- 当前车辆
- 曾拥有车辆
- 梦想车辆
- 计划购买车辆

每辆车拥有独立档案，包括品牌、车型、年份、颜色、发动机、变速箱、马力、扭矩、行驶里程、改装清单、保养记录、时间线、图库和视频。

### 车辆主页

每辆车都有独立主页，类似车辆自己的 Instagram。

车辆主页包含：

- 概览
- 动态
- 照片
- 视频
- 改装
- 保养
- 时间线
- 评论
- 收藏
- 点赞
- 粉丝
- 统计信息

### 车辆绑定动态

用户发布内容时必须先选择车辆。

支持的内容类型包括：

- 图片
- 视频
- 文字
- 改装记录
- 保养记录
- 自驾旅行
- 赛道体验
- 洗车分享
- 油耗分享
- 维修记录

### 品牌中心

品牌中心支持 BMW、Mercedes-Benz、Audi、Porsche、Tesla、Toyota、Honda、BYD、小米、极氪、领克等品牌扩展。

品牌页面包含车型、车友、热门动态、热门 Garage 和排行榜。

### 二手车

GarageX 的二手车不是传统信息发布页，而是基于车辆历史的可信展示。

出售车辆时可以展示：

- 保养历史
- 改装历史
- 车辆成长时间线
- 事故记录
- 所有公开动态
- 照片和视频

### 俱乐部与活动

支持创建品牌俱乐部、地区俱乐部、车型俱乐部和兴趣俱乐部。

活动类型包括跑山、赛道、聚会、洗车、品牌活动和自驾旅行。

### 地图模式

地图用于发现附近车辆、Garage、活动和车友。

位置采用模糊定位，保护车主隐私。

### AI 能力预留

后续可扩展：

- 上传照片识别车型
- 识别改装件
- 推荐轮毂、避震、包围
- 估算改装价格
- 估算二手车价格
- 保养提醒

## 技术栈

- Next.js App Router
- React
- TypeScript
- TailwindCSS
- shadcn/ui 风格基础组件
- Framer Motion 预留动画能力
- Prisma
- PostgreSQL
- Supabase
- Cloudinary
- Mapbox
- PWA

## 当前实现范围

当前版本已经包含第一阶段产品骨架：

- 首页
- Garage 页面
- 车辆主页
- 品牌中心
- 二手车页面
- 俱乐部页面
- 活动页面
- 地图页面
- 个人主页
- 发布动态页面
- Feed API
- Vehicle API
- Prisma 数据库模型
- 深色模式和浅色模式
- 响应式布局

## 页面结构

```txt
/
/search
/garage
/vehicles/demo-rs6
/brands/porsche
/market
/clubs
/events
/map
/profile/kai
/post/new
/api/feed
/api/vehicles/[id]
```

## 项目目录

```txt
app/
  api/
  brands/
  clubs/
  events/
  garage/
  map/
  market/
  post/
  profile/
  search/
  vehicles/
components/
  brand/
  feed/
  garage/
  layout/
  ui/
  vehicle/
lib/
  data.ts
  utils.ts
prisma/
  schema.prisma
types/
  domain.ts
public/
  manifest.json
```

## 数据库设计方向

Prisma schema 已经覆盖真实产品所需的核心领域模型：

- 用户
- Garage
- 品牌
- 车型
- 车辆
- 车辆所有权
- 动态
- 媒体
- 改装记录
- 保养记录
- 时间线事件
- 评论
- 点赞
- 收藏
- 关注
- 俱乐部
- 活动
- 二手车挂售
- 标签

## 本地运行

安装依赖：

```bash
npm install
```

复制环境变量：

```bash
cp .env.example .env
```

启动开发服务器：

```bash
npm run dev -- --hostname 127.0.0.1 --port 3001
```

访问：

```txt
http://127.0.0.1:3001
```

类型检查：

```bash
npm run typecheck
```

生产构建：

```bash
npm run build
```

Prisma 校验：

```bash
npx prisma validate
```

## 开发路线

### Phase 1: MVP 闭环

- 接入 Supabase Auth
- 接入真实 PostgreSQL 数据库
- 实现添加车辆
- 实现发布车辆动态
- 实现车辆主页真实数据渲染
- 实现 Garage 数据管理

### Phase 2: 车辆生命周期

- 改装记录
- 保养记录
- 时间线自动聚合
- 图库和视频
- 车辆隐私字段管理

### Phase 3: 社区增长

- 关注车辆
- 关注车主
- 评论
- 点赞
- 收藏
- 通知系统
- 话题和标签

### Phase 4: 品牌与车型中心

- 品牌数据
- 车型数据
- 品牌排行榜
- 热门 Garage
- 热门动态

### Phase 5: 二手车可信交易

- Garage 车辆出售
- 历史记录展示
- 事故声明
- 询价
- 收藏
- 卖家联系

### Phase 6: 地图与活动

- Mapbox 接入
- 模糊定位
- 附近车辆
- 附近 Garage
- 附近活动
- 活动报名

### Phase 7: AI 能力

- 车型识别
- 改装件识别
- 保养提醒
- 改装价格估算
- 二手车估价

## 设计原则

GarageX 的视觉方向参考 Apple、Tesla、Nothing、Porsche、Instagram 和 Notion。

设计关键词：

- 极简
- 高级
- 大量留白
- 图片优先
- 大卡片
- 深浅色模式
- 低信息密度
- 自然动效
- 现代无衬线字体

主色以黑、白、灰为主，品牌色只作为点缀。

## 项目愿景

GarageX 希望成为每一辆车的数字档案馆。

一辆车不只是品牌、型号和价格，它还有被拥有、被驾驶、被改装、被维护、被旅行、被热爱的一生。

GarageX 要做的，就是把这段生命周期记录下来，并让它成为一种新的汽车社交资产。
