const params = new URLSearchParams(window.location.search);
const companyId = params.get("id");

async function loadOptions() {
  const res = await fetch(`/companies/${companyId}/options`);
  const data = await res.json();
  document.getElementById("optionsList").innerHTML =
    data.map(o => `<li>${o.shares} shares @ ${o.exercise_price}</li>`).join("");
}

async function loadStocks() {
  const res = await fetch(`/companies/${companyId}/stocks`);
  const data = await res.json();
  document.getElementById("stocksList").innerHTML =
    data.map(s => `<li>${s.shares} shares @ ${s.price_per_share}</li>`).join("");
}

async function addOption() {
  const shares = document.getElementById("optShares").value;
  const price = document.getElementById("optPrice").value;
  await fetch(`/companies/${companyId}/options?shares=${shares}&exercise_price=${price}`, { method: "POST" });
  loadOptions();
}

async function addStock() {
  const shares = document.getElementById("stkShares").value;
  const price = document.getElementById("stkPrice").value;
  await fetch(`/companies/${companyId}/stocks?shares=${shares}&price_per_share=${price}`, { method: "POST" });
  loadStocks();
}

loadOptions();
loadStocks();
