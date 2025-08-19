const form = document.getElementById("transactionForm");
const historyList = document.getElementById("historyList");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

let transactions = [];
let totalIncome = 0;
let totalExpense = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value || "General";

    if (!desc || !amount) return alert("Please fill all fields");

    const transaction = {
        desc,
        amount,
        type,
        category
    };

    transactions.push(transaction);

    if (type === "income") {
        totalIncome += amount;
    } else {
        totalExpense += amount;
    }

    updateUI();
    form.reset();
});

function updateUI() {

    totalIncomeEl.textContent = totalIncome;
    totalExpenseEl.textContent = totalExpense;
    balanceEl.textContent = totalIncome - totalExpense;

    historyList.innerHTML = "";
    transactions.forEach(t => {
        const li = document.createElement("li");
        li.className = t.type;
        li.textContent = `${t.type === "income" ? "💵" : "💸"} ${t.desc} (${t.category}) ${t.type === "income" ? "+ ₹" : "- ₹"}${t.amount}`;
        historyList.appendChild(li);
    });
}