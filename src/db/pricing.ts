import type { ActivityId, Price } from "@/types";

/**
 * 车型与价格（单位：日元）
 *
 * - basePrice：原价
 * - discountPrice：折后价（可选）。填写后原价会显示为划线价
 */

export type Vehicle = {
  name: string;
  imageUrl: string;
};

export const vehicles = {
  noah: { name: "Toyota Noah", imageUrl: "/noah.png" },
  gr86: { name: "Toyota 86", imageUrl: "/86.jpg" },
  supra: { name: "Toyota GR Supra", imageUrl: "/supra.png" },
  gtr35: { name: "Nissan GT-R (R35)", imageUrl: "/gtr2017.png" },
} satisfies Record<string, Vehicle>;

export type VehicleId = keyof typeof vehicles;

export type ActivityPricing = {
  /** 首页活动卡片上显示的 "From" 起价 */
  from?: Price;
  /** 活动详情页里各车型选项的价格 */
  options: Partial<Record<VehicleId, Price>>;
};

export const prices = {
  daikokuMorning: {
    from: { basePrice: 11500 },
    options: {
      noah: { basePrice: 11500 },
    },
  },
  daikokuNight: {
    from: { basePrice: 13500, discountPrice: 10800 },
    options: {
      noah: { basePrice: 10800 },
      gr86: { basePrice: 15500 },
      supra: { basePrice: 35000 },
      gtr35: { basePrice: 35000 },
    },
  },
} satisfies Partial<Record<ActivityId, ActivityPricing>>;
