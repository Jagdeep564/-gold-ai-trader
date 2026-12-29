const $ = (id) => document.getElementById(id);
$("price").textContent = "—";

function calculate() {
  const balance = Number($("balance").value);
  const riskPct = Number($("risk").value);
  const stop = Number($("stop").value);
  const contract = Number($("contract").value);
  if (!(balance > 0 && riskPct > 0 && stop > 0 && contract > 0)) {
    alert("Enter positive numbers in all risk calculator fields.");
    return;
  }
  const riskAmount = balance * riskPct / 100;
  const lots = riskAmount / (stop * contract);
  $("riskAmount").textContent = riskAmount.toLocaleString("en-US",{style:"currency",currency:"USD"});
  $("lots").textContent = lots.toFixed(3);
}
$("calculate").addEventListener("click", calculate);
calculate();

const KEY = "gold-ai-trader-paper-journal-v1";
function getTrades() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function renderTrades() {
  const trades = getTrades();
  const area = $("journal");
  if (!trades.length) {
    area.innerHTML = '<p class="empty">No paper trades recorded yet.</p>';
    return;
  }
  area.innerHTML = trades.map(t => {
    const cls = t.pnl >= 0 ? "positive" : "negative";
    const sign = t.pnl > 0 ? "+" : "";
    return `<div class="trade-row"><span>${t.direction} · ${t.date}</span><b class="${cls}">${sign}$${t.pnl.toFixed(2)}</b></div>`;
  }).join("");
}
$("addTrade").addEventListener("click", () => {
  const pnl = Number($("pnl").value);
  if ($("pnl").value.trim() === "" || !Number.isFinite(pnl)) {
    alert("Enter a paper-trade result in USD.");
    return;
  }
  const trades = getTrades();
  trades.unshift({direction:$("direction").value,pnl,date:new Date().toLocaleString()});
  localStorage.setItem(KEY, JSON.stringify(trades.slice(0,100)));
  $("pnl").value = "";
  renderTrades();
});
$("clearJournal").addEventListener("click", () => {
  if (confirm("Delete all paper trades saved on this device?")) {
    localStorage.removeItem(KEY);
    renderTrades();
  }
});
renderTrades();
