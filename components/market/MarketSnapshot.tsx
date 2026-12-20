"use client";

import { useCallback, useEffect, useState } from "react";

interface MarketAsset {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number | null;
}

export default function MarketSnapshot() {
  const [assets, setAssets] = useState<MarketAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  const loadMarket = useCallback(async (signal: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/market", { signal });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Market data is currently unavailable.");
      if (!Array.isArray(result.assets)) throw new Error("Market data response was not in the expected format.");
      setAssets(result.assets);
    } catch (requestError) {
      if (requestError instanceof Error && requestError.name === "AbortError") return;
      setError(requestError instanceof Error ? requestError.message : "Could not load market data.");
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadMarket(controller.signal);
    return () => controller.abort();
  }, [loadMarket, refresh]);

  return (
    <section className="section-wrap market-section" aria-labelledby="market-heading">
      <div className="container">
        <div className="section-heading market-heading">
          <div>
            <span className="eyebrow">Live market data</span>
            <h2 id="market-heading">Digital asset market snapshot</h2>
            <p className="page-intro">Live public market data from CoinGecko. Prices are illustrative and can change quickly.</p>
          </div>
          <button className="secondary-button" type="button" onClick={() => setRefresh((value) => value + 1)} disabled={loading}>
            {loading ? "Loading…" : "Refresh"}
          </button>
        </div>
        {loading ? (
          <p className="portfolio-empty" role="status">Loading current market prices…</p>
        ) : error ? (
          <div className="market-state error" role="alert">
            <p>{error}</p>
            <button type="button" className="text-button" onClick={() => setRefresh((value) => value + 1)}>Try again</button>
          </div>
        ) : assets.length === 0 ? (
          <p className="market-state">No market data is available right now. Please try again later.</p>
        ) : (
          <div className="market-grid">
            {assets.map((asset) => {
              const change = asset.price_change_percentage_24h;
              return (
                <article className="investment-card market-card" key={asset.id}>
                  <span className="tag">{asset.symbol.toUpperCase()}</span>
                  <h3>{asset.name}</h3>
                  <strong>{asset.current_price.toLocaleString("en-US", { style: "currency", currency: "USD" })}</strong>
                  <p className={change !== null && change < 0 ? "market-change negative" : "market-change positive"}>
                    {change === null ? "24h change unavailable" : `${change >= 0 ? "+" : ""}${change.toFixed(2)}% today`}
                  </p>
                </article>
              );
            })}
          </div>
        )}
        <p className="rates-note">Market data provided by CoinGecko’s public API. Not investment advice.</p>
      </div>
    </section>
  );
}
