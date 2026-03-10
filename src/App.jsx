import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState(null);
  const [rates, setRates] = useState({});

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates));
  }, []);

  const convertCurrency = () => {
    const fromRate = rates[fromCurrency];
    const toRate = rates[toCurrency];

    const convertedAmount = (amount / fromRate) * toRate;
    setResult(convertedAmount.toFixed(2));
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="app">
      <div className="glass-card">

        <div className="box">
          <div className="label-row">
            <h3>From</h3>
            <span>Currency Type</span>
          </div>

          <div className="input-row">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {Object.keys(rates).map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="swap-btn" onClick={swapCurrencies}>
          swap
        </button>

        <div className="box">
          <div className="label-row">
            <h3>To</h3>
            <span>Currency Type</span>
          </div>

          <div className="input-row">
            <input type="text" value={result || 0} readOnly />

            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {Object.keys(rates).map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="convert-btn" onClick={convertCurrency}>
          Convert {fromCurrency} to {toCurrency}
        </button>

      </div>
    </div>
  );
}

export default App;
