import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import SummaryCard, { formatCurrency } from "../components/SummaryCard";
import HoldingsTable from "../components/HoldingsTable";
import Loader from "../components/Loader";
import { fetchHoldings, fetchCapitalGains } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(false);

    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsData, capitalGainsData]) => {
        if (!isMounted) return;
        setHoldings(holdingsData);
        setCapitalGains(capitalGainsData);
      })
      .catch(() => {
        if (isMounted) setError(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  function handleToggle(id) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((existingId) => existingId !== id)
        : [...prev, id],
    );
  }

  function handleToggleAll() {
    setSelectedIds((prev) =>
      prev.length === holdings.length
        ? []
        : holdings.map((holding) => holding.id),
    );
  }

  if (loading) {
    return (
      <div className="page">
        <Header />
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <Header />
        <div className="error-state">
          <span className="error-state__icon">⚠️</span>
          <h2>Something went wrong.</h2>
          <p>Please refresh.</p>
        </div>
      </div>
    );
  }

  // Sum up short-term / long-term profit and loss contributed by
  // the selected holdings, to be added on top of the baseline gains.
  const harvestedTotals = holdings
    .filter((holding) => selectedIds.includes(holding.id))
    .reduce(
      (acc, holding) => {
        if (holding.stGain > 0) acc.stProfits += holding.stGain;
        else acc.stLosses += Math.abs(holding.stGain);

        if (holding.ltGain > 0) acc.ltProfits += holding.ltGain;
        else acc.ltLosses += Math.abs(holding.ltGain);

        return acc;
      },
      { stProfits: 0, stLosses: 0, ltProfits: 0, ltLosses: 0 },
    );

  const preShortTerm = {
    profits: capitalGains.shortTerm.profits,
    losses: capitalGains.shortTerm.losses,
  };
  const preLongTerm = {
    profits: capitalGains.longTerm.profits,
    losses: capitalGains.longTerm.losses,
  };

  const afterShortTerm = {
    profits: preShortTerm.profits + harvestedTotals.stProfits,
    losses: preShortTerm.losses + harvestedTotals.stLosses,
  };
  const afterLongTerm = {
    profits: preLongTerm.profits + harvestedTotals.ltProfits,
    losses: preLongTerm.losses + harvestedTotals.ltLosses,
  };

  const preRealised =
    preShortTerm.profits -
    preShortTerm.losses +
    (preLongTerm.profits - preLongTerm.losses);
  const afterRealised =
    afterShortTerm.profits -
    afterShortTerm.losses +
    (afterLongTerm.profits - afterLongTerm.losses);

  const savings = preRealised - afterRealised;
  const savingsMessage =
    savings > 0 ? `You're going to save ${formatCurrency(savings)}` : null;

  return (
    <div className="page">
      <Header />

      <div className="cards-row">
        <SummaryCard
          title="Pre Harvesting"
          subtitle="Realised this year"
          variant="dark"
          shortTerm={preShortTerm}
          longTerm={preLongTerm}
        />
        <SummaryCard
          title="After Harvesting"
          subtitle={
            selectedIds.length > 0
              ? "With selected holdings"
              : "No holdings selected yet"
          }
          variant="gradient"
          shortTerm={afterShortTerm}
          longTerm={afterLongTerm}
          savingsMessage={savingsMessage}
        />
      </div>

      <HoldingsTable
        holdings={holdings}
        selectedIds={selectedIds}
        onToggle={handleToggle}
        onToggleAll={handleToggleAll}
      />
    </div>
  );
}

export default Dashboard;
