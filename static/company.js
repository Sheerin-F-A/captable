const params = new URLSearchParams(window.location.search);
const companyId = params.get("id");

async function loadOptions() {
  const res = await fetch(`/companies/${companyId}/options`);
  const data = await res.json();
  document.getElementById("optionsList").innerHTML =
    data.map(o => `
      <li>
        ${o.shares} shares @ ${o.exercise_price}
        <div class="meta">
          Granted: ${o.grant_date ? new Date(o.grant_date).toLocaleDateString() : "—"}
        </div>
        <div>
          <button onclick="editOption(${o.id}, ${o.shares}, ${o.exercise_price})">Edit</button>
          <button class="secondary" onclick="deleteOption(${o.id})">Delete</button>
        </div>
      </li>
    `).join("");
}

async function loadStocks() {
  const res = await fetch(`/companies/${companyId}/stocks`);
  const data = await res.json();
  document.getElementById("stocksList").innerHTML =
    data.map(s => `
      <li>
        ${s.shares} shares @ ${s.price_per_share}
        <div class="meta">
          Issued: ${s.issue_date ? new Date(s.issue_date).toLocaleDateString() : "—"}
        </div>
        <div>
          <button onclick="editStock(${s.id}, ${s.shares}, ${s.price_per_share})">Edit</button>
          <button class="secondary" onclick="deleteStock(${s.id})">Delete</button>
        </div>
      </li>
    `).join("");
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
async function editOption(id, oldShares, oldPrice) {
  const shares = prompt("Update shares", oldShares);
  if (shares === null) return;

  const price = prompt("Update exercise price", oldPrice);
  if (price === null) return;

  await fetch(
    `/options/${id}?shares=${shares}&exercise_price=${price}`,
    { method: "PUT" }
  );

  loadOptions();
}

async function editStock(id, oldShares, oldPrice) {
  const shares = prompt("Update shares", oldShares);
  if (shares === null) return;

  const price = prompt("Update price per share", oldPrice);
  if (price === null) return;

  await fetch(
    `/stocks/${id}?shares=${shares}&price_per_share=${price}`,
    { method: "PUT" }
  );

  loadStocks();
}

async function deleteOption(id) {
  if (!confirm("Delete this option?")) return;

  await fetch(`/options/${id}`, { method: "DELETE" });
  loadOptions();
}

async function deleteStock(id) {
  if (!confirm("Delete this stock?")) return;

  await fetch(`/stocks/${id}`, { method: "DELETE" });
  loadStocks();
}

loadOptions();
loadStocks();
