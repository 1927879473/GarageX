export type VehicleStatus = "current" | "previous" | "dream" | "planned";

export type MediaType = "image" | "video";

export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  coverImage: string;
  engine: string;
  transmission: string;
  power: string;
  torque: string;
  mileage: string;
  owner: {
    name: string;
    username: string;
    avatar: string;
  };
  stats: {
    followers: number;
    likes: number;
    posts: number;
  };
  status: VehicleStatus;
};

export type FeedPost = {
  id: string;
  type: "daily" | "mod" | "maintenance" | "trip" | "track" | "wash" | "fuel" | "repair";
  title: string;
  body: string;
  mediaUrl: string;
  mediaType: MediaType;
  vehicle: Pick<Vehicle, "id" | "slug" | "name" | "brand" | "model" | "coverImage">;
  author: Vehicle["owner"];
  tags: string[];
  likes: number;
  comments: number;
  saved: number;
};

export type Brand = {
  slug: string;
  name: string;
  country: string;
  accent: string;
  heroImage: string;
  vehicles: number;
  garages: number;
};
