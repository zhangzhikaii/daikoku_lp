import { ActivityData } from "@/types";
import {
  daikokuPosition,
  hotelStartPosition,
  rainbowBridgePosition,
  shinkukuStationEastPosition,
  tokyoTowerPosition,
} from "../points";

// Text: src/i18n/dictionaries/*.ts → activities.daikokuNight
// Prices & vehicles: src/db/pricing.ts → prices.daikokuNight
export const daikokuNight: ActivityData = {
  id: "daikokuNight",
  imageUrl: "/daikoku-6.avif",
  points: [
    {
      id: 1,
      place: "shinjuku",
      type: "StartPoint",
      position: hotelStartPosition,
      note: "meetGuide",
    },
    { id: 2, place: "car", type: "Onboard", note: "drive1h" },
    {
      id: 3,
      place: "tokyoTower",
      type: "PassByPoint",
      position: tokyoTowerPosition,
    },
    {
      id: 4,
      place: "rainbowBridge",
      type: "PassByPoint",
      position: rainbowBridgePosition,
    },
    {
      id: 5,
      place: "daikokuPA",
      type: "StopPoint",
      showId: "1",
      position: daikokuPosition,
      note: "carMeet1h",
    },
    { id: 6, place: "car", type: "Onboard", note: "drive1h" },
    {
      id: 7,
      place: "shinjuku",
      type: "DestinationPoint",
      position: shinkukuStationEastPosition,
      note: "goodbye",
    },
  ],
  options: [
    {
      vehicle: "noah",
      url: "https://carlifejapan.rezdy.com/763004/daikoku-pa-car-meet-visit?_gl=1%2A1lavcmo%2A_gcl_au%2AMTc1NjU2MTE0OS4xNzc4MDY3Mzk1LjEyNzk1MDgyODAuMTc3ODA3NTM0Ny4xNzc4MDc1MzQ2%2A_ga%2AMTE4NTMzODc0NS4xNzc3MTMwMzQz%2A_ga_J7SXS0R0D6%2AczE3NzgwNjczMTkkbzckZzEkdDE3NzgwNzU0NzckajU3JGwwJGg0NjMwOTk5Njk.&lang=en",
    },
    {
      vehicle: "gr86",
      url: "https://carlifejapan.rezdy.com/763009/daikoku-pa-car-meet-visit-in-a-gr86?_gl=1*1awzq87*_gcl_au*MTc1NjU2MTE0OS4xNzc4MDY3Mzk1LjEyNzk1MDgyODAuMTc3ODA3NTM0Ny4xNzc4MDc1MzQ2*_ga*MTE4NTMzODc0NS4xNzc3MTMwMzQz*_ga_J7SXS0R0D6*czE3NzgwNjczMTkkbzckZzEkdDE3NzgwNzU0ODIkajUyJGwwJGg0NjMwOTk5Njk",
    },
    {
      vehicle: "supra",
      url: "https://carlifejapan.rezdy.com/763011/ride-in-style-ride-the-gr-supra-to-daikoku?_gl=1*1r6fjxd*_gcl_au*MTc1NjU2MTE0OS4xNzc4MDY3Mzk1LjEyNzk1MDgyODAuMTc3ODA3NTM0Ny4xNzc4MDc1MzQ2*_ga*MTE4NTMzODc0NS4xNzc3MTMwMzQz*_ga_J7SXS0R0D6*czE3NzgwNjczMTkkbzckZzEkdDE3NzgwNzU0ODUkajQ5JGwwJGg0NjMwOTk5Njk",
    },
    {
      vehicle: "gtr35",
      url: "https://carlifejapan.rezdy.com/764766/our-premium-option-authentic-ride-the-gt-r35-to-daikoku?_gl=1*1c8107n*_gcl_au*MTEzMTAwMTA4OS4xNzc5MTE3NzA4LjEyNDg4NDY3MjQuMTc3OTI1MTIxNC4xNzc5MjUxMjE0*_ga*MTE4NTMzODc0NS4xNzc3MTMwMzQz*_ga_J7SXS0R0D6*czE3NzkyNTEyMDYkbzIwJGcxJHQxNzc5MjU0NzEwJGoyNiRsMCRoMjIxMjg5OTcw",
    },
  ],
};
