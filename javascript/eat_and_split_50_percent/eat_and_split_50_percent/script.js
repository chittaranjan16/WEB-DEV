const friends = [
  { id: 1, name: "saumya", balance: 2000 },
  { id: 2, name: "parth", balance: 700 },
  { id: 3, name: "vidhi", balance: -500 },
  { id: 4, name: "aditi", balance: 0 }
];

const friendsList = document.getElementById("friendsList");
const splitPanel = document.getElementById("splitPanel");


function getBalanceMessage(friend) {
  if (friend.balance > 0) {
    return `You owe ${friend.name} ₹${friend.balance}`;
  }

  if (friend.balance < 0) {
    return `${friend.name} owes you ₹${Math.abs(friend.balance)}`;
  }

  return `You and ${friend.name} are even`;
}

function displayFriends() {
  friendsList.innerHTML = "";

  friends.forEach(function (friend) {
    const friendRow = document.createElement("div");
    friendRow.className = "friend";

    friendRow.innerHTML = `<div class="friend-info">
        <div class="friend-name">${friend.name}
        </div>
        <div class="balance">${getBalanceMessage(friend)}</div>
        </div>
        <button type="button">Split</button>
    `;

    const splitButton = friendRow.querySelector("button");

    splitButton.addEventListener("click", function () {
      openSplitForm(friend);
    });

    friendsList.appendChild(friendRow);
  });
}


function openSplitForm(friend) {
  splitPanel.innerHTML = `
    <h2>Split Bill with ${friend.name}</h2>

    <div class="form-row">
      <label for="totalBill">Total Bill</label>
      <input type="number" id="totalBill" placeholder="Enter total bill">
    </div>

    <div class="form-row">
      <label for="yourExpense">Your Expense</label>
      <input type="number" id="yourExpense" placeholder="Enter your expense">
    </div>

    <div class="form-row">
      <label for="friendExpense">${friend.name}'s Expense</label>
      <input type="number" id="friendExpense" placeholder="Enter friend's expense">
    </div>

    <div class="form-row">
      <label for="payer">Who paid the bill?</label>
      <select id="payer">
        <option value="you">You</option>
        <option value="friend">${friend.name}</option>
      </select>
    </div>

    <button type="button" id="splitButton">Split</button>
  `;
}

displayFriends();
