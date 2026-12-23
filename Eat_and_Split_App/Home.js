let BillList = [
  { id: 1, name: "Soumya", balance: -2000 },
  { id: 2, name: "Rashi", balance: 700 },
  { id: 3, name: "Satya", balance: -500 },
  { id: 4, name: "Arpit", balance: 0 },
];

// Handling Friend List Dynamically using DOM
let listScr = document.getElementById("list-scr");

function displayTask(arr) {
  if (arr.length === 0) {
    document.getElementById("list-ele").innerText = "Your List is empty......";
    return;
  }
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].balance > 0) {
      str =
        str +
        `<div class="card c2 mb-3">
            <div>
                <h5 class="card-title">
                  <i class="fa-solid fa-user"></i>${arr[i].name}
                </h5>
                <p>${arr[i].name} Owe You:- ${Math.abs(arr[i].balance)}</p>
            </div>
            <div>
                <button class="btn btn-primary" onClick="splitWindow(${arr[i].id})">Split</button>
            </div>
          </div>`;
    } else if (arr[i].balance < 0) {
      str =
        str +
        `<div class="card c2 mb-3">
            <div>
                <h5 class="card-title">
                  <i class="fa-solid fa-user"></i>${arr[i].name}
                </h5>
                <p>You Owe ${arr[i].name}:- ${Math.abs(arr[i].balance)}</p>
            </div>
            <div>
                <button class="btn btn-primary" onClick="splitWindow(${arr[i].id})">Split</button>
            </div>
          </div>`;
    } else {
      str =
        str +
        `<div class="card c2 mb-3">
            <div>
                <h5 class="card-title">
                  <i class="fa-solid fa-user"></i>${arr[i].name}
                </h5>
                <p>You and ${arr[i].name} are even</p>
            </div> 
            <div>
                <button class="btn btn-primary" onClick="splitWindow(${arr[i].id})">Split</button>
            </div>
          </div>`;
    }
  }
  listScr.innerHTML = str;
}

// Handling Split Screen
let splitScr = document.getElementById("split-scr");

let temp = null;

function splitWindow(id) {
  temp = id;
  // Bringing The Split Screen
  splitScr.style.display = "block";
  let selectedFrnd = BillList.find((obj) => {
    return obj.id === id;
  });
  let str = "";
  str =
    str +
    `<div class="card-header bg-primary text-white text-center fs-3">
        Split Bill With ${selectedFrnd.name}
     </div>
    <button class="btn" id="cls-btn">❌</button>
     <div class="card-body">
        <input type="number" placeholder="Total Bill" class="form-control mb-2" id="total-val"/>
        <input type="number" placeholder="Your Expense" class="form-control mb-2" id="your-val"/>
        <input type="number" placeholder="${selectedFrnd.name} Expense" class="form-control mb-2" id="frnd-val" readonly/>
        <select class="form-select form-select-lg mb-3" aria-label="Large select example" id="select-val">
          <option value="You">You</option>
          <option value="${selectedFrnd.name}">${selectedFrnd.name}</option>
        </select>
        <button class="btn btn-primary" id="split-btn"> SPLIT </button>
     </div>`;
  splitScr.innerHTML = str;

  // Closing The Split Screen

  // Closing The Split Screen With Changes.
  let splitBtn = document.getElementById("split-btn");
  let tval = document.getElementById("total-val");
  let yval = document.getElementById("your-val");
  let fVal = document.getElementById("frnd-val");
  let selVal = document.getElementById("select-val");
  yval.addEventListener("input", function () {
    let total = Number(tval.value);
    let yourExpense = Number(yval.value);
    if (tval.value === "" || yval.value === "") {
      fVal.value = "";
      return;
    }
    if (yourExpense > total || yourExpense < 0) {
      fVal.value = "";
      return;
    }
    fVal.value = total - yourExpense;
  });
  splitBtn.addEventListener("click", function () {
    let totalBill = Number(tval.value);
    let yourExpense = Number(yval.value);
    if (tval.value === "" || yval.value === "") {
      alert("Please fill all the fields!");
      return;
    }
    let friendExpense = totalBill - yourExpense;
    fVal.value = friendExpense;
    if (selVal.value === "You") {
      selectedFrnd.balance += friendExpense;
    } else {
      selectedFrnd.balance -= yourExpense;
    }
    splitScr.style.display = "none";
    displayTask(BillList);
  });

  // Closing Without Changing
  let clsBtn = document.getElementById("cls-btn");
  clsBtn.addEventListener("click", function () {
    splitScr.style.display = "none";
  });
}

// Handling Adding New Friend Into List
let addBtn = document.getElementById("add-btn");
let addNew = document.getElementById("add-new-frnd");
let addNewData = document.getElementById("new-data");
let addNewDataBtn = document.getElementById("add-new-data-btn");

addBtn.addEventListener("click", function () {
  addNew.style.display = "block";
});

addNewDataBtn.addEventListener("click", function () {
  let n = addNewData.value;
  let obj = { id: BillList.length + 1, name: n, balance: 0 };
  BillList.push(obj);
  displayTask(BillList);
  addNew.style.display = "none";
});

displayTask(BillList);
