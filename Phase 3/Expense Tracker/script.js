const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');

const incomeList = document.getElementById('incomeList');
const expenseList = document.getElementById('expenseList');

const balanceEl = document.getElementById('balance');
const incomeTotalEl = document.getElementById('incomeTotal');
const expenseTotalEl = document.getElementById('expenseTotal');

const addIncomeBtn = document.getElementById('addIncome');
const addExpenseBtn = document.getElementById('addExpense');

let incomeTotal = 0;
let expenseTotal = 0;
let transactions = [];

// Update balance
function updateSummary() {
  const balance = incomeTotal - expenseTotal;
  balanceEl.innerText = `₹${balance.toFixed(2)}`;
  incomeTotalEl.innerText = `₹${incomeTotal.toFixed(2)}`;
  expenseTotalEl.innerText = `₹${expenseTotal.toFixed(2)}`;
}

// Add transaction
function addTransaction(type) {
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categorySelect.value;

  if (desc === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter valid description and amount!');
    return;
  }

  const transaction = { desc, amount, category, type };
  transactions.push(transaction);

  const li = document.createElement('li');
  li.innerText = `${desc} (${category}) - ₹${amount.toFixed(2)}`;

  if (type === 'income') {
    incomeList.appendChild(li);
    incomeTotal += amount;
  } else {
    expenseList.appendChild(li);
    expenseTotal += amount;
  }

  updateSummary();

  descInput.value = '';
  amountInput.value = '';
}

// Event listeners
addIncomeBtn.addEventListener('click', () => addTransaction('income'));
addExpenseBtn.addEventListener('click', () => addTransaction('expense'));

// Export CSV
document.getElementById('exportCSV').addEventListener('click', () => {
  let csvContent = "data:text/csv;charset=utf-8,Type,Description,Category,Amount\n";
  transactions.forEach(t => {
    csvContent += `${t.type},${t.desc},${t.category},${t.amount}\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "transactions.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});