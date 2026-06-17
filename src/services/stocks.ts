const FINNHUB_API_KEY = "d8j6stpr01qgth6irdm0d8j6stpr01qgth6irdmg";
const TWELVE_DATA_API_KEY = "07e4493fa2eb4430a89b3c7c6279dee9";

// Single Stock
export const getCompanyProfile = async (symbol: string) => {
  const response = await fetch(
    `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
  );

  return response.json();
};

export const getStockQuote = async (symbol: string) => {
  const response = await fetch(
    `https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${TWELVE_DATA_API_KEY}`,
  );

  return response.json();
};

export const getHistoricalPrices = async (
  symbol: string,
  interval = "1day",
) => {
  const response = await fetch(
    `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&outputsize=30&apikey=${TWELVE_DATA_API_KEY}`,
  );

  return response.json();
};

// For All Stocks
export const getRandomStocks = async () => {
  const symbols = [
    "NVDA",
    "AAPL",
    "MSFT",
    "AMZN",
    "META",
    "GOOGL",
    "TSLA",
    "AMD",
    "NFLX",
    "SHOP",
    "PLTR",
    "UBER",
  ];

  const stocks = await Promise.all(
    symbols.map(async (symbol) => {
      try {
        const [profileRes, quoteRes] = await Promise.all([
          fetch(
            `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
          ),
          fetch(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
          ),
        ]);

        const profile = await profileRes.json();

        const quote = await quoteRes.json();

        return {
          symbol,
          name: profile?.name || symbol,
          logo: profile?.logo || "",
          price: Number(quote?.c || 0),
          change: Number(quote?.dp || 0),
          currency: profile?.currency || "USD",
        };
      } catch (error) {
        console.error(error);

        return {
          symbol,
          name: symbol,
          logo: "",
          price: 0,
          change: 0,
          currency: "USD",
        };
      }
    }),
  );

  return stocks;
};

// For home Screen
export type StockData = {
  symbol: string;
  logo: string;
  change: number;
  price: number;
  currency: string;
};

export async function getStockData(symbol: string): Promise<StockData> {
  try {
    const [profileRes, quoteRes] = await Promise.all([
      fetch(
        `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
      ),

      fetch(
        `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
      ),
    ]);

    const profile = await profileRes.json();

    const quote = await quoteRes.json();

    return {
      symbol,
      logo: profile.logo || "",
      change: Number(quote.dp || 0),
      price: Number(quote.c || 0),
      currency: profile.currency || "USD",
    };
  } catch (error) {
    console.error("STOCK ERROR:", symbol, error);

    return {
      symbol,
      logo: "",
      change: 0,
      price: 0,
      currency: "USD",
    };
  }
}
