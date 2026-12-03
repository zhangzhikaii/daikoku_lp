import { ActivityData } from "@/types";
import {
  daikokuPosition,
  hotelStartPosition,
  meijiJinguGaienPosition,
  rainbowBridgePosition,
  shinkukuStationEastPosition,
  tokyoTowerPosition,
} from "../points";

// Text: src/i18n/dictionaries/*.ts → activities.daikokuMorning
// Prices & vehicles: src/db/pricing.ts → prices.daikokuMorning
export const daikokuMorning: ActivityData = {
  id: "daikokuMorning",
  imageUrl: "/daikoku-morning-2.jpeg",
  points: [
    {
      id: 1,
      place: "shinjuku",
      type: "StartPoint",
      position: hotelStartPosition,
      note: "meetGuide",
    },
    { id: 2, place: "car", type: "Onboard", note: "drive15min" },
    {
      id: 3,
      place: "meijiJinguGaien",
      type: "StopPoint",
      showId: "1",
      position: meijiJinguGaienPosition,
      note: "carMeet30min",
    },
    { id: 4, place: "car", type: "Onboard", note: "drive30min" },
    {
      id: 5,
      place: "tokyoTower",
      type: "PassByPoint",
      position: tokyoTowerPosition,
    },
    {
      id: 6,
      place: "rainbowBridge",
      type: "PassByPoint",
      position: rainbowBridgePosition,
    },
    {
      id: 7,
      place: "daikokuPA",
      type: "StopPoint",
      showId: "2",
      position: daikokuPosition,
      note: "carMeet1h",
    },
    { id: 8, place: "car", type: "Onboard", note: "drive1h" },
    {
      id: 9,
      place: "shinjuku",
      type: "DestinationPoint",
      position: shinkukuStationEastPosition,
      note: "goodbye",
    },
  ],
  options: [
    {
      vehicle: "noah",
      url: "https://carlifejapan.rezdy.com/763018/morning-daikoku-pa-car-meet-visit?_gl=1*1r6fjxd*_gcl_au*MTc1NjU2MTE0OS4xNzc4MDY3Mzk1LjEyNzk1MDgyODAuMTc3ODA3NTM0Ny4xNzc4MDc1MzQ2*_ga*MTE4NTMzODc0NS4xNzc3MTMwMzQz*_ga_J7SXS0R0D6*czE3NzgwNjczMTkkbzckZzEkdDE3NzgwNzU0ODUkajQ5JGwwJGg0NjMwOTk5Njk",
    },
  ],
};
