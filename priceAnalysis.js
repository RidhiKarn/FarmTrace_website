// Mock AI price analysis using real mandi prices
const realMandiPrices = {
  'tomato': { min: 15, max: 35, avg: 25 },
  'potato': { min: 12, max: 28, avg: 20 },
  'onion': { min: 18, max: 32, avg: 25 },
  'carrot': { min: 14, max: 26, avg: 20 },
  'cucumber': { min: 20, max: 40, avg: 30 },
  'spinach': { min: 25, max: 45, avg: 35 }
};

async function getAIMandiPrice(produceType, location, freshness) {
  // In production, call real API
  // For now, return mock price with variation

  if (!realMandiPrices[produceType.toLowerCase()]) {
    return null;
  }

  const basePrices = realMandiPrices[produceType.toLowerCase()];

  // Adjust price based on freshness
  let multiplier = 1.0;
  if (freshness === '0-2 days') multiplier = 1.2; // 20% premium for very fresh
  else if (freshness === '3-5 days') multiplier = 1.0;
  else if (freshness === '6-10 days') multiplier = 0.85;
  else multiplier = 0.7;

  const suggestedPrice = Math.round(basePrices.avg * multiplier);

  return {
    produceType,
    location,
    suggestedPrice,
    minPrice: Math.round(basePrices.min * multiplier),
    maxPrice: Math.round(basePrices.max * multiplier),
    confidence: 0.85,
    lastUpdated: new Date()
  };
}

module.exports = { getAIMandiPrice };
