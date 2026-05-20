let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

let budget =
localStorage.getItem("budget") || 0;

document.getElementById("welcome")
.innerHTML =
"Hi, " + localStorage.getItem("user");

function logout(){

    window.location.href =
    "index.html";
}

function showSection(section){

    if(section === "dashboard"){

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    }

    if(section === "expenses"){

        document
        .getElementById("expenseHeading")
        .scrollIntoView({
            behavior:"smooth"
        });
    }

    if(section === "analytics"){

        document
        .getElementById("analyticsHeading")
        .scrollIntoView({
            behavior:"smooth"
        });
    }

    if(section === "bills"){

        document
        .getElementById("billsHeading")
        .scrollIntoView({
            behavior:"smooth"
        });
    }
}

function clearAllData(){

    const confirmReset =
    confirm("Delete all expenses?");

    if(confirmReset){

        localStorage.clear();

        location.reload();
    }
}

function setBudget(){

    budget =
    document.getElementById("budgetInput").value;

    localStorage.setItem("budget",budget);

    updateUI();
}

function addExpense(){

    const title =
    document.getElementById("title").value;

    const amount =
    Number(document.getElementById("amount").value);

    const category =
    document.getElementById("category").value;

    const paymentMode =
    document.getElementById("paymentMode").value;

    const recurring =
    document.getElementById("recurring").checked;

    const expenseDate =
    document.getElementById("expenseDate").value;

    if(title === "" || amount === ""){

        alert("Please fill all fields");

        return;
    }

    const expense = {

        title,
        amount,
        category,
        paymentMode,
        recurring,
        paid:false,
        date:expenseDate
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    clearInputs();

    updateUI();
}

function clearInputs(){

    document.getElementById("title").value = "";

    document.getElementById("amount").value = "";

    document.getElementById("expenseDate").value = "";
}

function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    updateUI();
}

function togglePaid(index){

    expenses[index].paid =
    !expenses[index].paid;

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    updateUI();
}

function updateUI(){

    const table =
    document.getElementById("expenseTable");

    table.innerHTML = "";

    const recurringDiv =
    document.getElementById("recurringBills");

    recurringDiv.innerHTML = "";

    let total = 0;

    let categoryTotals = {};

    const searchValue =
    document.getElementById("searchInput")
    ?.value
    .toLowerCase() || "";

    const selectedMonth =
    document.getElementById("monthFilter")
    ?.value || "";

    expenses.forEach((expense,index)=>{

        if(
            searchValue &&
            !expense.title
            .toLowerCase()
            .includes(searchValue)
        ){
            return;
        }

        if(
            selectedMonth &&
            !expense.date.startsWith(selectedMonth)
        ){
            return;
        }

        total += expense.amount;

        if(categoryTotals[expense.category]){

            categoryTotals[expense.category]
            += expense.amount;

        }else{

            categoryTotals[expense.category]
            = expense.amount;
        }

        table.innerHTML += `

        <tr>

        <td>${expense.title}</td>

        <td>₹${expense.amount}</td>

        <td>${expense.category}</td>

        <td>${expense.date}</td>

        <td>${expense.paymentMode}</td>

        <td>
        ${expense.recurring ? "Yes" : "No"}
        </td>

        <td>

        <span class="${expense.paid ? 'paid' : 'pending'}">

        ${expense.paid ? 'Paid' : 'Pending'}

        </span>

        </td>

        <td>

        <button
        class="delete-btn"
        onclick="deleteExpense(${index})">

        Delete

        </button>

        </td>

        </tr>
        `;

        if(expense.recurring){

            recurringDiv.innerHTML += `

            <div class="bill-card">

            <h3>${expense.title}</h3>

            <p>₹${expense.amount}</p>

            <p>Due Date: ${expense.date}</p>

            <button onclick="togglePaid(${index})">

            ${expense.paid ? 'Paid ✅' : 'Mark Paid'}

            </button>

            </div>
            `;
        }
    });

    document.getElementById("totalSpending")
    .innerHTML = "₹" + total;

    const status =
    document.getElementById("status");

    if(total > budget){

        status.innerHTML =
        `<span style="color:red;">
        Overspend ₹${total-budget}
        </span>`;

    }else{

        status.innerHTML =
        `<span style="color:green;">
        Savings ₹${budget-total}
        </span>`;
    }

    renderCharts(categoryTotals);
}

let pieChart;
let barChart;

function renderCharts(categoryTotals){

    const pie =
    document.getElementById("pieChart");

    if(pieChart){
        pieChart.destroy();
    }

    pieChart = new Chart(pie,{

        type:"doughnut",

        data:{

            labels:
            Object.keys(categoryTotals),

            datasets:[{

                data:
                Object.values(categoryTotals)
            }]
        }
    });

    const bar =
    document.getElementById("barChart");

    if(barChart){
        barChart.destroy();
    }

    barChart = new Chart(bar,{

        type:"bar",

        data:{

            labels:
            Object.keys(categoryTotals),

            datasets:[{

                data:
                Object.values(categoryTotals)
            }]
        }
    });
}

updateUI();

