export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  source: string;
  pubDate: string;
}

const RSS_FEEDS = [
  {
    name: "CoinDesk",
    url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
  },
  {
    name: "CoinTelegraph",
    url: "https://cointelegraph.com/rss",
  },
  {
    name: "NewsBTC",
    url: "https://www.newsbtc.com/feed/",
  },
];

const RSS2JSON = "https://api.rss2json.com/v1/api.json?rss_url=";

const FALLBACK_IMAGE = "../assets/images/elite.io-logo.png";

function extractImage(item: any): string {
  try {
    // CoinTelegraph / CoinDesk
    if (item.thumbnail) return item.thumbnail;

    if (item.enclosure?.url) {
      return item.enclosure.url;
    }

    if (item["media:content"]?.$?.url) {
      return item["media:content"].$.url;
    }

    if (item["media:thumbnail"]?.$?.url) {
      return item["media:thumbnail"].$.url;
    }

    const html = item.content || item.contentSnippet || item.description || "";

    const match = html.match(/<img[^>]+src="([^">]+)"/);

    if (match?.[1]) {
      return match[1];
    }

    return FALLBACK_IMAGE;
  } catch {
    return FALLBACK_IMAGE;
  }
}

async function fetchFeed(feed: {
  name: string;
  url: string;
}): Promise<NewsArticle[]> {
  try {
    const response = await fetch(`${RSS2JSON}${encodeURIComponent(feed.url)}`);

    const data = await response.json();

    if (!data.items) {
      return [];
    }

    return data.items.map((item: any, index: number) => ({
      id: `${feed.name}-${index}-${Date.now()}`,
      title: item.title || "",
      description:
        item.description || item.content || item.contentSnippet || "",
      image: item.thumbnail || extractImage(item) || FALLBACK_IMAGE,
      link: item.link || "",
      source: feed.name,
      pubDate: item.pubDate || "",
    }));
  } catch (error) {
    console.log("RSS ERROR:", feed.name, error);
    return [];
  }
}

export async function getLatestNews(): Promise<NewsArticle[]> {
  try {
    const results = await Promise.all(RSS_FEEDS.map(fetchFeed));

    const merged = results.flat();

    merged.sort(
      (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime(),
    );

    return merged.slice(0, 20);
  } catch (error) {
    console.log("NEWS FETCH ERROR:", error);
    return [];
  }
}
