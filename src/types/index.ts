import type { Dictionary } from "@/i18n/dictionaries";
import type { VehicleId } from "@/db/pricing";

export type ActivityId = keyof Dictionary["activities"];
export type PlaceId = keyof Dictionary["places"];
export type NoteId = keyof Dictionary["notes"];

export type Position = {
  lat: number;
  lng: number;
};

export type PointType =
  | "PassByPoint"
  | "StopPoint"
  | "StartPoint"
  | "DestinationPoint"
  | "Onboard";

type WithPosition = { position: Position };

type PointOf<Text> =
  | (Text & { id: number; type: "PassByPoint" } & WithPosition)
  | (Text & { id: number; type: "StopPoint"; showId: string } & WithPosition)
  | (Text & { id: number; type: "StartPoint" } & WithPosition)
  | (Text & { id: number; type: "DestinationPoint" } & WithPosition)
  | (Text & { id: number; type: "Onboard" });

/** Route point as written in `src/db/activities`: text is referenced by dictionary key. */
export type PointData = PointOf<{ place: PlaceId; note?: NoteId }>;

/** Route point with text resolved for one locale. */
export type Point = PointOf<{ name: string; description?: string }>;

export type PointWithPosition = Extract<Point, WithPosition>;

export type Price = {
  discountPrice?: number;
  basePrice: number;
};

/** Booking option as written in `src/db/activities`. Image and price come from `src/db/pricing.ts`. */
export type OptionData = {
  vehicle: VehicleId;
  url: string;
};

export type ActivityOption = {
  title: string;
  shortDescription: string;
  url: string;
  imageUrl: string;
  price: Price;
};

/** Activity as written in `src/db/activities`. Text lives in the dictionaries. */
export type ActivityData = {
  id: ActivityId;
  imageUrl: string;
  points: PointData[];
  options: OptionData[];
};

/** Activity with text resolved for one locale. */
export type Activity = {
  id: ActivityId;
  title: string;
  imageUrl: string;
  options: ActivityOption[];
  shortDescription: string;
  points: Point[];
  price?: Price;
};
