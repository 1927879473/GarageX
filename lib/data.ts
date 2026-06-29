import type { Brand, FeedPost, Vehicle } from "@/types/domain";

export const vehicles: Vehicle[] = [
  {
    id: "veh_001",
    slug: "demo-rs6",
    name: "Midnight RS6",
    brand: "Audi",
    model: "RS6 Avant",
    year: 2023,
    color: "Nardo Grey",
    coverImage:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=85",
    engine: "4.0L V8 Twin Turbo",
    transmission: "8-speed Tiptronic",
    power: "591 hp",
    torque: "800 Nm",
    mileage: "12,480 km",
    owner: {
      name: "Kai Chen",
      username: "kai",
      avatar: "KC"
    },
    stats: {
      followers: 12800,
      likes: 96300,
      posts: 86
    },
    status: "current"
  },
  {
    id: "veh_002",
    slug: "taycan-st",
    name: "Silver Current",
    brand: "Porsche",
    model: "Taycan Sport Turismo",
    year: 2024,
    color: "Dolomite Silver",
    coverImage:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85",
    engine: "Dual Motor EV",
    transmission: "2-speed rear axle",
    power: "590 hp",
    torque: "850 Nm",
    mileage: "5,920 km",
    owner: {
      name: "Mia Zhou",
      username: "mia",
      avatar: "MZ"
    },
    stats: {
      followers: 9100,
      likes: 71200,
      posts: 42
    },
    status: "dream"
  },
  {
    id: "veh_003",
    slug: "model3-track",
    name: "Quiet Lap",
    brand: "Tesla",
    model: "Model 3 Performance",
    year: 2022,
    color: "Pearl White",
    coverImage:
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1600&q=85",
    engine: "Dual Motor EV",
    transmission: "Single-speed",
    power: "450 hp",
    torque: "660 Nm",
    mileage: "28,300 km",
    owner: {
      name: "Alex Lin",
      username: "alex",
      avatar: "AL"
    },
    stats: {
      followers: 6700,
      likes: 43800,
      posts: 61
    },
    status: "previous"
  }
];

export const feedPosts: FeedPost[] = [
  {
    id: "post_001",
    type: "mod",
    title: "换上 BBS FI-R 后，车的姿态终于安静下来了",
    body: "这次只做轮毂、胎宽和轻微倾角，保留日常可用性。",
    mediaUrl:
      "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=1200&q=85",
    mediaType: "image",
    vehicle: vehicles[0],
    author: vehicles[0].owner,
    tags: ["改装", "轮毂", "Audi"],
    likes: 2480,
    comments: 168,
    saved: 602
  },
  {
    id: "post_002",
    type: "maintenance",
    title: "10,000 km 小保养记录",
    body: "机油、刹车油检查、底盘复检，所有记录同步到车辆时间线。",
    mediaUrl:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=85",
    mediaType: "image",
    vehicle: vehicles[1],
    author: vehicles[1].owner,
    tags: ["保养", "Porsche", "电车"],
    likes: 1320,
    comments: 94,
    saved: 430
  },
  {
    id: "post_003",
    type: "track",
    title: "周末赛道日：热衰减比想象中来得更早",
    body: "原厂刹车跑两节就开始软，下周准备升级皮和油。",
    mediaUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    mediaType: "image",
    vehicle: vehicles[2],
    author: vehicles[2].owner,
    tags: ["赛道", "Tesla", "刹车"],
    likes: 1910,
    comments: 121,
    saved: 388
  }
];

export const brands: Brand[] = [
  {
    slug: "porsche",
    name: "Porsche",
    country: "Germany",
    accent: "#D5001C",
    heroImage:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85",
    vehicles: 12480,
    garages: 8930
  },
  {
    slug: "audi",
    name: "Audi",
    country: "Germany",
    accent: "#B6B6B6",
    heroImage:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=85",
    vehicles: 18620,
    garages: 11200
  },
  {
    slug: "tesla",
    name: "Tesla",
    country: "United States",
    accent: "#E82127",
    heroImage:
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1600&q=85",
    vehicles: 22600,
    garages: 15400
  }
];

export const timeline = [
  { date: "2026.06", title: "公开 Garage", body: "车辆主页完成认证并开放关注。" },
  { date: "2026.05", title: "Stage 1 ECU", body: "动力提升至 690 hp，保留原厂排气阀门逻辑。" },
  { date: "2026.03", title: "10,000 km 保养", body: "机油、滤芯、刹车油检查，记录同步至档案。" },
  { date: "2025.12", title: "第一次山路活动", body: "与本地 Avant 俱乐部完成 180 km 路线。" }
];
