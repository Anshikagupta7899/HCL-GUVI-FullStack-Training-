const STORAGE_KEY = "moneymate_transactions";
const THEME_KEY = "moneymate_theme";

const transactionForm = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const transactionList = document.querySelector("#transactionList");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterType = document.querySelector("#filterType");
const formFeedback = document.querySelector("#formFeedback");

let transactions = loadTransactions();

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2
});

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not load saved transactions:", error);
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function createId() {
  return (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clearErrors() {
  ["descriptionError", "amountError", "dateError"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });
  formFeedback.textContent = "";
}

function validateForm() {
  clearErrors();
  let isValid = true;
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!description) {
    document.querySelector("#descriptionError").textContent = "Please enter a description.";
    isValid = false;
  }
  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    isValid = false;
  }
  if (!date) {
    document.querySelector("#dateError").textContent = "Please select a date.";
    isValid = false;
  }
  return isValid;
}

function updateSummary() {
  const totalIncome = transactions
    .filter(({ type }) => type === "income")
    .reduce((total, { amount }) => total + amount, 0);
  const totalExpenses = transactions
    .filter(({ type }) => type === "expense")
    .reduce((total, { amount }) => total + amount, 0);
  const balance = totalIncome - totalExpenses;

  document.querySelector("#totalIncome").textContent = formatCurrency(totalIncome);
  document.querySelector("#totalExpenses").textContent = formatCurrency(totalExpenses);
  document.querySelector("#balance").textContent = formatCurrency(balance);
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}

function renderTransactions() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedType = filterType.value;

  const filteredTransactions = transactions
    .filter((transaction) => selectedType === "all" || transaction.type === selectedType)
    .filter(({ description, category }) =>
      description.toLowerCase().includes(searchTerm) ||
      category.toLowerCase().includes(searchTerm)
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  transactionList.innerHTML = "";
  emptyState.hidden = filteredTransactions.length > 0;
  if (filteredTransactions.length === 0) {
    const hasTransactions = transactions.length > 0;
    emptyState.querySelector("h3").textContent = hasTransactions ? "No matching transactions" : "No transactions yet";
    emptyState.querySelector("p").textContent = hasTransactions
      ? "Try changing your search or filter."
      : "Add your first transaction to see where your money goes.";
    transactionList.appendChild(emptyState);
  } else {
    filteredTransactions.forEach((transaction) => {
      const { id, description, amount, type, category, date } = transaction;
      const item = document.createElement("article");
      item.className = `transaction-item ${type}`;

      const icon = document.createElement("span");
      icon.className = "transaction-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = type === "income" ? "↙" : "↗";

      const info = document.createElement("div");
      info.className = "transaction-info";
      const name = document.createElement("p");
      name.className = "transaction-name";
      name.textContent = description;
      const meta = document.createElement("p");
      meta.className = "transaction-meta";
      meta.textContent = `${category} · ${formatDate(date)}`;
      info.append(name, meta);

      const right = document.createElement("div");
      right.className = "transaction-right";
      const value = document.createElement("span");
      value.className = "transaction-amount";
      value.textContent = `${type === "income" ? "+" : "−"} ${formatCurrency(amount)}`;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-button";
      deleteButton.type = "button";
      deleteButton.textContent = "×";
      deleteButton.setAttribute("aria-label", `Delete ${description}`);
      deleteButton.addEventListener("click", () => deleteTransaction(id));

      right.append(value, deleteButton);
      item.append(icon, info, right);
      transactionList.appendChild(item);
    });
  }

  document.querySelector("#transactionCount").textContent =
    `${transactions.length} ${transactions.length === 1 ? "transaction" : "transactions"}`;
}

function refreshApp() {
  saveTransactions();
  updateSummary();
  renderTransactions();
}

function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);
  refreshApp();
}

transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const newTransaction = {
    id: createId(),
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value
  };

  transactions.push(newTransaction);
  refreshApp();
  transactionForm.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  formFeedback.textContent = "Transaction added successfully!";
  descriptionInput.focus();
});

searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);

document.querySelector("#clearAllButton").addEventListener("click", () => {
  if (transactions.length === 0) return;
  const confirmed = window.confirm("Delete all transactions? This cannot be undone.");
  if (confirmed) {
    transactions = [];
    refreshApp();
  }
});

document.querySelector("#exportButton").addEventListener("click", () => {
  if (transactions.length === 0) {
    window.alert("There are no transactions to export yet.");
    return;
  }
  const headers = ["Description", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map(({ description, amount, type, category, date }) =>
    [description, amount, type, category, date]
  );
  const csvCell = (value) => `"${String(value).replaceAll('"', '""')}"`;
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "moneymate-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
});

const themeToggle = document.querySelector("#themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem(THEME_KEY, theme);
}
themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});
dateInput.value = new Date().toISOString().slice(0, 10);
applyTheme(localStorage.getItem(THEME_KEY) || "light");
updateSummary();
renderTransactions();
