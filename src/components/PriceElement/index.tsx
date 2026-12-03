"use client";

import { Price } from "@/types";
import { localeTags } from "@/i18n/config";
import { useDictionary, useLocale } from "@/i18n/I18nProvider";

type Props = {
  price: Price;
  hasFrom?: boolean;
};

export const PriceElement: React.FC<Props> = ({ price, hasFrom = true }) => {
  const { basePrice, discountPrice } = price;
  const tag = localeTags[useLocale()];
  const t = useDictionary().price;

  return (
    <div className="flex text-gray-600 text-md items-end gap-2">
      {hasFrom && t.from}
      {discountPrice != null && (
        <span className="line-through">¥{basePrice.toLocaleString(tag)}</span>
      )}
      <span
        className={`font-semibold text-xl ${
          discountPrice != null ? "text-red-700" : "text-gray-900"
        }`}
      >
        ¥{(discountPrice ?? basePrice).toLocaleString(tag)}
      </span>
    </div>
  );
};
