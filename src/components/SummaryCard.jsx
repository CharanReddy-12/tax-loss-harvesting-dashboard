import React from "react";
import "./SummaryCard.css";

function formatCurrency(value) {
  const isNegative = value < 0;
  const formatted = Math.abs(value).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
  return `${isNegative ? "-" : ""}₹${formatted}`;
}

// A single Profit / Loss / Net row. Re-keying the value span on change
// makes the number fade in fresh whenever it updates.
function StatRow({ label, value, tone }) {
  return (
    <div className="stat-row">
      <span className="stat-row__label">{label}</span>
      <span
        key={value}
        className={`stat-row__value mono fade-value ${tone ? `stat-row__value--${tone}` : ""}`}
      >
        {formatCurrency(value)}
      </span>
    </div>
  );
}

function GainBlock({ title, profits, losses }) {
  const net = profits - losses;
  return (
    <div className="gain-block">
      <p className="gain-block__title">{title}</p>
      <StatRow label="Profits" value={profits} tone="positive" />
      <StatRow label="Losses" value={-losses} tone="negative" />
      <StatRow label="Net Gain" value={net} tone={net >= 0 ? "positive" : "negative"} />
    </div>
  );
}

function SummaryCard({
  title,
  subtitle,
  variant = "dark", // "dark" | "gradient"
  shortTerm,
  longTerm,
  savingsMessage,
}) {
  const realisedGains =
    shortTerm.profits - shortTerm.losses + (longTerm.profits - longTerm.losses);

  return (
    <div className={`summary-card summary-card--${variant}`}>
      <div className="summary-card__header">
        <div>
          <p className="summary-card__eyebrow">{subtitle}</p>
          <h2 className="summary-card__title">{title}</h2>
        </div>
        <div className="summary-card__badge">
          {variant === "dark" ? "Current" : "Simulated"}
        </div>
      </div>

      <div className="summary-card__blocks">
        <GainBlock title="Short Term" profits={shortTerm.profits} losses={shortTerm.losses} />
        <div className="summary-card__divider" />
        <GainBlock title="Long Term" profits={longTerm.profits} losses={longTerm.losses} />
      </div>

      <div className="summary-card__total">
        <span className="summary-card__total-label">Realised Capital Gains</span>
        <span
          key={realisedGains}
          className={`summary-card__total-value mono fade-value ${
            realisedGains >= 0 ? "summary-card__total-value--pos" : "summary-card__total-value--neg"
          }`}
        >
          {formatCurrency(realisedGains)}
        </span>
      </div>

      {savingsMessage && (
        <div className="summary-card__savings">
          <span className="summary-card__savings-icon">🎉</span>
          {savingsMessage}
        </div>
      )}
    </div>
  );
}

export default SummaryCard;
export { formatCurrency };
