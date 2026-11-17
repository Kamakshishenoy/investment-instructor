"use client";

import { useState } from "react";

export default function CalculatorPage() {
  const [initialAmount, setInitialAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const handleCalculate = () => {
    const principal = Number(initialAmount) || 0;
    const years = Number(duration) || 0;
    const estimatedTotal = principal + principal * 0.12 * years;
    setTotalAmount(estimatedTotal.toFixed(2));
  };

  return (
    <main className="wireframe-calculator-page">
      <div className="calculator-shell">
        <header className="wireframe-header">
          <div className="logo-chip">LOGO</div>
          <button className="contact-btn">CONTACT US</button>
        </header>

        <section className="calculator-panel">
          <div className="title-bar">
            <span className="mini-box" />
            <h1>VARIOUS INVESTMENTS</h1>
          </div>

          <div className="calculator-body">
            <div className="calculator-label">CALCULATOR:</div>

            <div className="field-row">
              <div className="field-wrap">
                <label>INITIAL AMOUNT:</label>
                <input
                  type="number"
                  className="number-box"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(e.target.value)}
                  aria-label="Initial amount"
                />
              </div>

              <div className="field-wrap">
                <label>TIME (Duration of Scheme):</label>
                <input
                  type="number"
                  className="number-box"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  aria-label="Time duration"
                />
              </div>
            </div>

            <div className="field-wrap full-width">
              <label>TOTAL AMOUNT RECEIVED:</label>
              <input
                type="text"
                className="number-box large-box"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                aria-label="Total amount received"
                placeholder="Enter amount"
              />
            </div>

            <div className="calculator-action-row">
              <button className="calculate-btn" onClick={handleCalculate}>
                CALCULATE
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
