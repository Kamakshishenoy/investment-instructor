import { NextResponse } from "next/server";

export const revalidate = 60;

const marketUrl =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=4&page=1&sparkline=false&price_change_percentage=24h";

export async function GET() {
  try {
    const response = await fetch(marketUrl, {
      next: { revalidate: 60 },
      headers: { accept: "application/json" },
    });
    if (!response.ok) {
      return NextResponse.json(
        { error: "Market data provider is temporarily unavailable. Please try again later." },
        { status: response.status === 429 ? 503 : 502 },
      );
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: "Market data provider returned an invalid response." }, { status: 502 });
    }
    const assets = data.filter(
      (asset): asset is {
        id: string;
        name: string;
        symbol: string;
        current_price: number;
        price_change_percentage_24h: number | null;
      } =>
        typeof asset === "object" &&
        asset !== null &&
        typeof asset.id === "string" &&
        typeof asset.name === "string" &&
        typeof asset.symbol === "string" &&
        typeof asset.current_price === "number" &&
        (typeof asset.price_change_percentage_24h === "number" ||
          asset.price_change_percentage_24h === null),
    );
    return NextResponse.json({ assets });
  } catch (error) {
    console.error("Market data request failed:", error);
    return NextResponse.json(
      { error: "Could not reach the public market data provider. Please try again later." },
      { status: 502 },
    );
  }
}
