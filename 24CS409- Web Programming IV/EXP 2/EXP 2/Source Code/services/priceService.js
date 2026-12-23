const GST_PERCENT = 3; // estimate used for comparison

function calculatePrice(pricePerGram, makingChargePercent, grams) {
  const goldValue = pricePerGram * grams;
  const makingCharge = goldValue * (makingChargePercent / 100);
  const gst = (goldValue + makingCharge) * (GST_PERCENT / 100);
  const round = (n) => Math.round(n * 100) / 100;
  return { goldValue: round(goldValue), makingCharge: round(makingCharge), gst: round(gst), total: round(goldValue + makingCharge + gst) };
}

module.exports = { calculatePrice };
