async function loadCompanies() {
  const search = document.getElementById("search").value;
  const res = await fetch(`/companies?search=${search}`);
  const data = await res.json();

  const ul = document.getElementById("companyList");
  ul.innerHTML = "";

  data.forEach(c => {
    ul.innerHTML += `<li><a href="/company.html?id=${c.id}">${c.name}</a></li>`;
  });
}

async function addCompany() {
  const name = document.getElementById("newCompany").value;
  await fetch(`/companies?name=${name}`, { method: "POST" });
  loadCompanies();
}

loadCompanies();
