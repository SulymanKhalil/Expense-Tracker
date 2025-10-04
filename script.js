// Elements Selection
const balance = document.getElementById("balance")
const income = document.getElementById("income")
const expense = document.getElementById("expense")
const transactionList = document.getElementById("transaction-list")
const form = document.getElementById("form")
const text = document.getElementById("text")
const amount = document.getElementById("amount")

// Get saved transactions or empty array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Assigning values of Transactions
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateValues()
    updateLocalStorage()

    text.value = "";
    amount.value = "";
})

// Adding transaction to DOM
function addTransactionToDOM(transaction) {
    const emptyMsg = document.querySelector("#transaction-list p");
    if (emptyMsg) emptyMsg.remove();

    const sign = transaction.amount < 0 ? "-" : "+";
    const item = document.createElement("li")

    item.classList.add("flex", "justify-between", "items-center", "bg-white", "shadow", "p-2", "rounded-lg", "hover:bg-teal-50", "transition-colors", "duration-200")

    if (transaction.amount < 0) {
        item.classList.add("border-r-4", "border-orange-500", "text-orange-600")
    } else {
        item.classList.add("border-r-4", "border-teal-500", "text-teal-600")
    }

    item.dataset.id = transaction.id;

    item.innerHTML = `
    ${transaction.text} <span>${sign}${Math.abs(transaction.amount)}</span>
    <button class="delete-btn text-red-500 text-xl font-bold px-2 hover:scale-110 transition-transform duration-200"><i class="fa-solid fa-trash"></i></button>
    `;

    transactionList.appendChild(item);
}

// Updateing Values
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    const incomeTotal =
        amounts.filter(item => item > 0)
            .reduce((acc, item) => acc + item, 0)
            .toFixed(2);

    const totalExpense = (
        amounts.filter(item => item < 0)
            .reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerText = `$${total}`
    income.innerText = `+$${incomeTotal}`
    expense.innerText = `-$${totalExpense}`
}

// Deleting Transaction
transactionList.addEventListener("click", (e) => {
    if (e.target.classList.contains("fa-trash")) {
        const item = e.target.parentElement.parentElement;
        const id = parseInt(item.dataset.id);

        removeTransaction(id);
    }
})

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id)
    updateLocalStorage()
    init()
}

// Refreshing Transaction List
function init() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = `<p class="text-gray-400 text-center italic">No transaction yet — add one below</p>`;
    } else {
        transactions.forEach(addTransactionToDOM);
    }
    updateValues();
}

// Adding to Local Storage
function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Calling Init to Load transtions
init()