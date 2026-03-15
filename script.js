const pricing = {
  "3-6 cm": [
    { qty: 1, pricePerPiece: 200, modelPerPiece: 185, printPerPiece: 15 },
    { qty: 3, pricePerPiece: 150, modelPerPiece: 135, printPerPiece: 15 },
    { qty: 5, pricePerPiece: 100, modelPerPiece: 85, printPerPiece: 15 },
  ],
  "7-10 cm": [
    { qty: 1, pricePerPiece: 220, modelPerPiece: 185, printPerPiece: 35 },
    { qty: 3, pricePerPiece: 165, modelPerPiece: 130, printPerPiece: 35 },
    { qty: 5, pricePerPiece: 110, modelPerPiece: 75, printPerPiece: 35 },
  ],
  "11-15 cm": [{ qty: 1, pricePerPiece: 250, modelPerPiece: 185, printPerPiece: 65 }],
  "16-20 cm": [{ qty: 1, pricePerPiece: 280, modelPerPiece: 185, printPerPiece: 95 }],
  "21-25 cm": [{ qty: 1, pricePerPiece: 340, modelPerPiece: 185, printPerPiece: 155 }],
};

const currency = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
  minimumFractionDigits: 0,
});

const sizeSelect = document.getElementById("size");
const packageSelect = document.getElementById("package");
const result = document.getElementById("result");
const priceTable = document.getElementById("price-table");

function renderSizes() {
  Object.keys(pricing).forEach((size, index) => {
    const option = document.createElement("option");
    option.value = size;
    option.textContent = size;
    if (index === 0) option.selected = true;
    sizeSelect.append(option);
  });
}

function renderPackages(size) {
  packageSelect.innerHTML = "";

  pricing[size].forEach((pkg, index) => {
    const option = document.createElement("option");
    option.value = pkg.qty;
    option.textContent = `${pkg.qty} ${pkg.qty === 1 ? "figurka" : "figurki"}`;
    if (index === 0) option.selected = true;
    packageSelect.append(option);
  });
}

function renderTable() {
  const rows = [];

  Object.entries(pricing).forEach(([size, packages]) => {
    packages.forEach((pkg) => {
      rows.push(`
        <tr>
          <td>${size}</td>
          <td>${pkg.qty} szt.</td>
          <td>${currency.format(pkg.pricePerPiece)}</td>
          <td>${currency.format(pkg.modelPerPiece)}</td>
          <td>${currency.format(pkg.printPerPiece)}</td>
        </tr>
      `);
    });
  });

  priceTable.innerHTML = rows.join("");
}

function calculate() {
  const size = sizeSelect.value;
  const qty = Number(packageSelect.value);
  const selected = pricing[size].find((pkg) => pkg.qty === qty);

  if (!selected) {
    result.innerHTML = `<h2>Wynik</h2><p>Nie udało się znaleźć ceny dla wybranych parametrów.</p>`;
    return;
  }

  const total = selected.pricePerPiece * selected.qty;
  const modelTotal = selected.modelPerPiece * selected.qty;
  const printTotal = selected.printPerPiece * selected.qty;

  result.innerHTML = `
    <h2>Wynik</h2>
    <div class="summary">
      <span>Rozmiar: <b>${size}</b></span>
      <span>Pakiet: <b>${selected.qty} szt.</b></span>
      <span>Cena za sztukę: <b>${currency.format(selected.pricePerPiece)}</b></span>
      <strong>Łączna cena: ${currency.format(total)}</strong>
      <span>W tym model: ${currency.format(modelTotal)}</span>
      <span>W tym wydruk: ${currency.format(printTotal)}</span>
    </div>
  `;
}

sizeSelect.addEventListener("change", () => {
  renderPackages(sizeSelect.value);
  calculate();
});

document.getElementById("calculate").addEventListener("click", calculate);

renderSizes();
renderPackages(sizeSelect.value);
renderTable();
calculate();
