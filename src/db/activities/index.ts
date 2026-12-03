import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type {
  Activity,
  ActivityData,
  ActivityOption,
  Point,
  PointData,
} from "@/types";
import {
  prices,
  vehicles,
  type ActivityPricing,
  type VehicleId,
} from "../pricing";
import { daikokuMorning } from "./daikokuMorning";
import { daikokuNight } from "./daikokuNight";
import { hakone } from "./hakone";

export const activityData: ActivityData[] = [
  daikokuMorning,
  daikokuNight,
  hakone,
];

type OptionText = { title: string; description: string };

function localize(data: ActivityData, locale: Locale): Activity {
  const dict = getDictionary(locale);
  const text = dict.activities[data.id];
  const pricing = (prices as Partial<Record<string, ActivityPricing>>)[data.id];

  const points = data.points.map(({ place, note, ...rest }: PointData) => ({
    ...rest,
    name: dict.places[place],
    description: note ? dict.notes[note] : undefined,
  })) as Point[];

  const options = data.options.map(({ vehicle, url }): ActivityOption => {
    const optionText = (text.options as Partial<Record<VehicleId, OptionText>>)[
      vehicle
    ];
    const price = pricing?.options[vehicle];
    if (!optionText || !price) {
      throw new Error(
        `Missing ${!price ? "price" : `"${locale}" text`} for ${data.id} / ${vehicle}`,
      );
    }
    return {
      title: optionText.title,
      shortDescription: optionText.description,
      url,
      imageUrl: vehicles[vehicle].imageUrl,
      price,
    };
  });

  return {
    id: data.id,
    title: text.title,
    shortDescription: text.description,
    imageUrl: data.imageUrl,
    price: pricing?.from,
    points,
    options,
  };
}

export const getActivities = (locale: Locale): Activity[] =>
  activityData.map((data) => localize(data, locale));

export const getActivity = (
  id: string,
  locale: Locale,
): Activity | undefined => {
  const data = activityData.find((activity) => activity.id === id);
  return data && localize(data, locale);
};
