import React from "react";
import HoldingRow from "./HoldingRow";
import "./HoldingsTable.css";

function HoldingsTable({ holdings, selectedIds, onToggle, onToggleAll }) {
  const allSelected = holdings.length > 0 && selectedIds.length === holdings.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <div className="holdings-card">
      <div className="holdings-card__header">
        <div>
          <h2 className="holdings-card__title">Your Holdings</h2>
          <p className="holdings-card__subtitle">
            {selectedIds.length} of {holdings.length} selected for harvesting
          </p>
        </div>
      </div>

      <div className="holdings-table-wrap">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="holdings-table__select">
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected;
                    }}
                    onChange={onToggleAll}
                    aria-label="Select all holdings"
                  />
                  <span className="checkbox__box" />
                </label>
              </th>
              <th>Asset</th>
              <th>Holdings</th>
              <th>Avg. Buy Price</th>
              <th>Current Price</th>
              <th>Short Term Gain</th>
              <th>Long Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((holding) => (
              <HoldingRow
                key={holding.id}
                holding={holding}
                isSelected={selectedIds.includes(holding.id)}
                onToggle={onToggle}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HoldingsTable;
