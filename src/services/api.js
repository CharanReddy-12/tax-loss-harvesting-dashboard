import holdings from "../data/holdings";
import capitalGains from "../data/capitalGains";

// Simulated network delay, just like a real API call.
const DELAY_MS = 500;

/**
 * Fetches the user's current holdings.
 * Resolves after DELAY_MS with the holdings array.
 */
export function fetchHoldings() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(holdings);
      } catch (err) {
        reject(err);
      }
    }, DELAY_MS);
  });
}

/**
 * Fetches the user's baseline realised capital gains for the year.
 * Resolves after DELAY_MS with { shortTerm, longTerm }.
 */
export function fetchCapitalGains() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(capitalGains);
      } catch (err) {
        reject(err);
      }
    }, DELAY_MS);
  });
}
