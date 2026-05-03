const form = document.querySelector("#calculator-form");
const marketInput = document.querySelector("#market");
const ordersInput = document.querySelector("#orders");
const averageOrderInput = document.querySelector("#average-order");
const commissionInput = document.querySelector("#commission");
const annualTurnoverOutput = document.querySelector("#annual-turnover");
const annualSavingsOutput = document.querySelector("#annual-savings");
const formulaText = document.querySelector("#formula-text");
const currencyAffix = document.querySelector("#currency-affix");

const currencyLabels = {
  PLN: "zł",
  RON: "lei",
  EUR: "€",
  HUF: "Ft",
  CZK: "Kč",
  UAH: "₴",
};

function formatMoney(value, currency) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function readPositiveNumber(input) {
  const value = Number(input.value);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function calculate() {
  const currency = marketInput.value;
  const monthlyOrders = readPositiveNumber(ordersInput);
  const averageOrder = readPositiveNumber(averageOrderInput);
  const commissionPercent = readPositiveNumber(commissionInput);

  const annualTurnover = monthlyOrders * averageOrder * 12;
  const annualSavings = annualTurnover * (commissionPercent / 100);

  currencyAffix.textContent = currencyLabels[currency];
  annualTurnoverOutput.textContent = formatMoney(annualTurnover, currency);
  annualSavingsOutput.textContent = formatMoney(annualSavings, currency);
  formulaText.textContent = `${monthlyOrders} orders × ${formatMoney(
    averageOrder,
    currency,
  )} × 12 months × ${commissionPercent}% commission`;
}

form.addEventListener("input", calculate);
calculate();
