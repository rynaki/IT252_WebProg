let expenses = [];
let nextId = 1;
let currentFilter = "All";

const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const errorEl = document.getElementById("error");
const listEl = document.getElementById("expense-list");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("count");
const breakdownEl = document.getElementById("breakdown");
const filtersEl = document.getElementById("filters");

function calculateTotal(list) {
  return list.reduce((sum, expense) => sum + expense.amount, 0);
}

function formatPeso(value) {
  return "₱" + value.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function escapeHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("shake");
  void errorEl.offsetWidth;
  errorEl.classList.add("shake");
}

const getVisibleExpenses = () =>
  currentFilter === "All"
    ? expenses
    : expenses.filter((expense) => expense.category === currentFilter);

const renderBreakdown = (list, total) => {
  const totals = list.reduce((acc, { category, amount }) => {
    acc[category] = (acc[category] || 0) + amount;
    return acc;
  }, {});

  breakdownEl.innerHTML = Object.entries(totals)
    .map(([category, amount]) =>
      `<span class="${category}" style="width:${(amount / total) * 100}%"></span>`
    )
    .join("");
};

const render = () => {
  const visible = getVisibleExpenses();

  if (visible.length === 0) {
    listEl.innerHTML = `<li class="empty" style="display:block">Nothing here yet. Add an expense!</li>`;
  } else {
 
    listEl.innerHTML = visible
      .map(({ id, title, amount, category }) => { 
        return `
          <li>
            <span class="dot ${category}"></span>
            <span class="item-title">${escapeHTML(title)}
              <span class="item-cat">${category}</span>
            </span>
            <span>${formatPeso(amount)}</span>
            <button class="del" data-id="${id}" aria-label="Delete ${escapeHTML(title)}">✕</button>
          </li>`;
      })
      .join("");
  }

  const total = calculateTotal(visible);
  totalEl.textContent = formatPeso(total);
  countEl.textContent = `${visible.length} item${visible.length === 1 ? "" : "s"} shown`;
  renderBreakdown(visible, total);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "") {
    showError("Please enter a title for the expense.");
    return;
  }
  if (amountInput.value === "" || Number.isNaN(amount)) {
    showError("Please enter a valid amount.");
    return;
  }
  if (amount <= 0) {
    showError("Amount must be greater than 0.");
    return;
  }

  const newExpense = { id: nextId, title, amount, category };
  nextId = nextId + 1;

  expenses = [...expenses, newExpense];

  errorEl.textContent = "";
  form.reset();
  titleInput.focus();
  render();
});

filtersEl.addEventListener("click", (event) => {
  const button = event.target.closest(".chip");
  if (!button) return;

  currentFilter = button.dataset.category;

  filtersEl.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip === button));
  });
  render();
});

listEl.addEventListener("click", (event) => {
  const button = event.target.closest(".del");
  if (!button) return;

  const id = Number(button.dataset.id);
  expenses = expenses.filter((expense) => expense.id !== id);
  render();
});

render();