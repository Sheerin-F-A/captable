let showingAll = false;

function renderCompanies(data) {
  const ul = document.getElementById("companyList");
  ul.innerHTML = "";

  data.forEach(c => {
    const safeName = (c.name ?? "").replace(/'/g, "\\'");
    ul.innerHTML += `
      <li>
        <a href="/company.html?id=${c.id}">${c.name}</a>

        <div>
          <button onclick="renameCompany(${c.id}, '${safeName}')">Edit</button>
          <button class="secondary" onclick="deleteCompany(${c.id})">Delete</button>
        </div>
      </li>
    `;
  });
}

async function loadAllCompanies() {
  const res = await fetch(`/companies`);
  const data = await res.json();
  renderCompanies(data);
}

async function searchCompanies() {
  const search = document.getElementById("search").value.trim();

  // If empty search, show nothing (your desired behavior)
  if (!search) {
    document.getElementById("companyList").innerHTML = "";
    return;
  }

  const res = await fetch(`/companies?search=${encodeURIComponent(search)}`);
  const data = await res.json();
  renderCompanies(data);
}

async function addCompany() {
  const name = document.getElementById("newCompany").value.trim();
  if (!name) return;

  await fetch(`/companies?name=${encodeURIComponent(name)}`, { method: "POST" });
  document.getElementById("newCompany").value = "";

  // Refresh based on current mode
  if (showingAll) {
    await loadAllCompanies();
  } else {
    await searchCompanies();
  }
}

async function renameCompany(id, oldName) {
  const name = prompt("New company name", oldName);
  if (!name) return;

  await fetch(`/companies/${id}?name=${encodeURIComponent(name)}`, { method: "PUT" });

  // Refresh based on current mode
  if (showingAll) {
    await loadAllCompanies();
  } else {
    await searchCompanies();
  }
}

function toggleAll(button) {
  if (!showingAll) {
    showingAll = true;
    button.innerText = "Hide";
    loadAllCompanies();
  } else {
    showingAll = false;
    button.innerText = "Show All";
    document.getElementById("companyList").innerHTML = "";
  }
}

async function deleteCompany(id) {
  if (!confirm("Delete this company and all related data?")) return;

  await fetch(`/companies/${id}`, { method: "DELETE" });

  if (showingAll) loadAllCompanies();
  else searchCompanies();
}
