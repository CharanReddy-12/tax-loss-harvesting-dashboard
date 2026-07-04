import React from "react";
import { formatCurrency } from "./SummaryCard";

function GainCell({ value }) {
  const isPositive = value >= 0;
  return (
    <span
      className={`gain-cell mono ${isPositive ? "gain-cell--pos" : "gain-cell--neg"}`}
    >
      {isPositive ? "+" : ""}
      {formatCurrency(value)}
    </span>
  );
}

function HoldingRow({ holding, isSelected, onToggle }) {
  const {
    id,
    name,
    symbol,
    logoColor,
    quantity,
    avgBuyPrice,
    currentPrice,
    stGain,
    ltGain,
  } = holding;

  // Amount to Sell = total holdings quantity when selected, otherwise 0.
  const amountToSell = isSelected ? quantity : 0;
  const initials = symbol.slice(0, 1);

  return (
    <tr className={`holding-row ${isSelected ? "holding-row--selected" : ""}`}>
      <td className="holding-row__select">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggle(id)}
            aria-label={`Select ${name}`}
          />
          <span className="checkbox__box" />
        </label>
      </td>

      <td>
        <div className="asset-cell">
          <span className="coin-logo" style={{ background: logoColor }}>
            {initials}
          </span>
          <div className="asset-cell__text">
            <span className="asset-cell__name">{name}</span>
            <span className="asset-cell__symbol">{symbol}</span>
          </div>
        </div>
      </td>

      <td className="mono">{quantity.toLocaleString("en-IN")}</td>
      <td className="mono">{formatCurrency(avgBuyPrice)}</td>
      <td className="mono">{formatCurrency(currentPrice)}</td>
      <td>
        <GainCell value={stGain} />
      </td>
      <td>
        <GainCell value={ltGain} />
      </td>
      <td className="mono holding-row__amount">
        {amountToSell.toLocaleString("en-IN")}
      </td>
    </tr>
  );
}

export default HoldingRow;
