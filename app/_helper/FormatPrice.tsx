"use client";

import React from "react";

interface FormatPriceProps {
  price?: number | string;
  currency?: string;
  locale?: string;
}

const FormatPrice: React.FC<FormatPriceProps> = ({
  price = 0,
  currency = "USD",
  locale = "en-US",
}) => {
  const formattedPrice = React.useMemo(() => {
    const num = Number(price);
    if (isNaN(num) || num <= 0) return `$0.00`;

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  }, [price, currency, locale]);

  return <>{formattedPrice}</>;
};

export default FormatPrice;
