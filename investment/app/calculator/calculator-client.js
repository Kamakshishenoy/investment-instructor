"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../site-header";
import { fdRates, fdRatesCheckedOn } from "../fd-rates";
import { sampleReturns } from "../sample-returns";

function SampleReturnsTable({ category }) {
  return (
    <div className="rates-table-wrap">
      <table className="rates-table sample-rates-table">
        <caption>
          Fictional demonstration data only; not actual investment performance
        </caption>
        <thead>
          <tr>
            <th scope="col">Example</th>
            <th scope="col">{category.returnLabel}</th>
            <th scope="col">Period</th>
          </tr>
        </thead>
        <tbody>
          {category.entries.map((entry) => (
            <tr key={entry.name}>
              <th scope="row">{entry.name}</th>
              <td className="rate-value">{entry.annualReturn}%</td>
              <td>1 year · sample</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CalculatorClient({ selectedCategory }) {
  const [initialAmount, setInitialAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [annualRate, setAnnualRate] = useState("8");
  const [totalAmount, setTotalAmount] = useState(null);

  const handleCalculate = (event) => {
    event.preventDefault();
    const principal = Number(initialAmount);
    const years = Number(duration);
    const rate = Number(annualRate);
    const estimatedTotal = principal * (1 + rate / 100) ** years;
    setTotalAmount(estimatedTotal);
  };

  const visibleSampleReturns =
    selectedCategory === "all"
      ? sampleReturns
      : sampleReturns.filter((category) => category.id === selectedCategory);
  const showDepositRates =
    selectedCategory === "all" || selectedCategory === "fixed-deposits";
  const selectedTitle =
    visibleSampleReturns[0]?.title ||
    (showDepositRates ? "Fixed deposits" : "Investment");

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />
        <section className="section-wrap calculator-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Investment calculator</span>
              <h1>Estimate your investment growth.</h1>
              <p className="page-intro">
                Enter an initial amount, time horizon, and an assumed annual
                return to see an illustrative estimate.
              </p>
            </div>

            <form
              id="calculator"
              className="calculator-card"
              onSubmit={handleCalculate}
            >
              <div className="calculator-fields">
                <label className="calculator-field">
                  <span>Initial amount</span>
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    required
                    value={initialAmount}
                    onChange={(event) => {
                      setInitialAmount(event.target.value);
                      setTotalAmount(null);
                    }}
                    placeholder="e.g. 10000"
                  />
                </label>

                <label className="calculator-field">
                  <span>Time horizon (years)</span>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="1"
                    required
                    value={duration}
                    onChange={(event) => {
                      setDuration(event.target.value);
                      setTotalAmount(null);
                    }}
                    placeholder="e.g. 10"
                  />
                </label>

                <label className="calculator-field">
                  <span>Assumed annual return (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    required
                    value={annualRate}
                    onChange={(event) => {
                      setAnnualRate(event.target.value);
                      setTotalAmount(null);
                    }}
                  />
                </label>
              </div>

              <button className="primary-button" type="submit">
                Calculate estimate
              </button>

              {totalAmount !== null && (
                <p className="calculator-result" aria-live="polite">
                  Estimated future value:{" "}
                  <strong>
                    {totalAmount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </strong>
                </p>
              )}
              <p className="calculator-disclaimer">
                Estimate assumes annual compounding. Actual returns vary and
                are not guaranteed.
              </p>
            </form>

            <Link
              className="text-button calculator-back-link"
              href="/investments"
            >
              Back to investment options
            </Link>
          </div>
        </section>

        <section
          className="section-wrap alt-section"
          id="reference-data"
          aria-labelledby="reference-data-heading"
        >
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Reference data · {selectedTitle}</span>
              <h2 id="reference-data-heading">
                {selectedCategory === "all"
                  ? "Compare sample returns and bank rates"
                  : `${selectedTitle} reference data`}
              </h2>
              <p className="page-intro">
                Use these figures as references when entering an assumed annual
                return above. Stocks, mutual funds, and ETF names and returns
                are fictional demo data.
              </p>
            </div>

            {visibleSampleReturns.map((category) => (
              <section
                className="reference-data-section"
                key={category.id}
                aria-labelledby={`reference-${category.id}`}
              >
                <h3 id={`reference-${category.id}`}>
                  {category.title} · sample 1-year returns
                </h3>
                <SampleReturnsTable category={category} />
                <p className="rates-note">
                  {category.description} Actual returns fluctuate and are not
                  guaranteed.
                </p>
              </section>
            ))}

            {showDepositRates && (
              <section
                className="reference-data-section"
                aria-labelledby="reference-fixed-deposits"
              >
                <h3 id="reference-fixed-deposits">
                  Fixed deposits · published bank rates
                </h3>
                <p className="rates-note">
                  Rates checked on {fdRatesCheckedOn}. Deposit terms differ and
                  rates can change; verify the current rate and terms with the
                  bank.
                </p>
                <div className="rates-table-wrap">
                  <table className="rates-table">
                    <caption>
                      Indicative fixed-deposit interest rates from eight Indian
                      banks
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Bank</th>
                        <th scope="col">Rate p.a.</th>
                        <th scope="col">Example offer / tenure</th>
                        <th scope="col">Effective date</th>
                        <th scope="col">Official source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fdRates.map((item) => (
                        <tr key={item.bank}>
                          <th scope="row">{item.bank}</th>
                          <td className="rate-value">{item.rate}%</td>
                          <td>{item.offer}</td>
                          <td>{item.effectiveDate}</td>
                          <td>
                            <a
                              href={item.source}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View bank rates
                              <span className="sr-only">
                                {" "}
                                for {item.bank}
                              </span>
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="rates-note">
                  Interest payout, compounding, deposit amount, customer
                  eligibility, tax, and early-withdrawal rules affect final
                  returns. These rates are not guaranteed future returns.
                </p>
              </section>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
