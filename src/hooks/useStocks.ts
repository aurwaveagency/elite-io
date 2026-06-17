import { useEffect, useState } from "react";
import { getStockData } from "../services/stocks";

const SYMBOLS = ["NVDA", "TSLA", "AAPL", "META"];

export default function useStocks() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStocks = async () => {
    try {
      const results = await Promise.all(
        SYMBOLS.map((symbol) => getStockData(symbol)),
      );

      setStocks(results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStocks();

    // Refresh every 15 minutes
    const interval = setInterval(() => {
      loadStocks();
    }, 900000);

    return () => clearInterval(interval);
  }, []);

  return {
    stocks,
    loading,
    refresh: loadStocks,
  };
}
