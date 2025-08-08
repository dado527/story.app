export type Reference = { title: string; url: string; why: string; confidence: number };
/**
 * Placeholder: tries Bing or SerpAPI + TMDB/OMDb if keys are set.
 * If not configured, returns generic patterns (and explains).
 */
export async function researchReferences(query: string): Promise<{refs: Reference[], note: string}> {
  const hasBing = !!process.env.BING_SEARCH_KEY;
  const hasSerp = !!process.env.SERPAPI_KEY;
  if (!hasBing && !hasSerp) {
    return {
      refs: [
        { title: "Pattern: escalation via midpoint reversal", url: "#", why: "Serve a rafforzare l'atto 2 al minuto 50.", confidence: 0.5 },
        { title: "Pattern: antagonista specchio del difetto", url: "#", why: "Rende il conflitto più personale.", confidence: 0.5 },
        { title: "Pattern: payoff oggettuale", url: "#", why: "Chiude un setup tangibile introdotto nell'atto 1.", confidence: 0.5 }
      ],
      note: "Ricerca web non configurata: imposta BING_SEARCH_KEY o SERPAPI_KEY per reference reali."
    };
  }
  // Minimal stub: we don't call external APIs here.
  return {
    refs: [],
    note: "Ricerca reale attiva ma non implementata nel starter. Il backend deve integrare le API scelte."
  };
}
