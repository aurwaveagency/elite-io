import React from "react";
import StockCard from "./StockCard";

type Props = {
  stock: any;
};

export default function TodaysPicksCards({ stock }: Props) {
  return <StockCard stock={stock} />;
}
