const friends = [
  { id: 1, name: "Saumya", balance: 2000 },
  { id: 2, name: "Rashi", balance: -700 },
  { id: 3, name: "Satya", balance: -500 },
  { id: 4, name: "Arpit", balance: 0 }
];

const friendsList = document.getElementById("friendsList");
const splitPanel = document.getElementById("splitPanel");

function formatAmount(amount) {
  return "₹" + Math.abs(amount).toLocaleString("en-IN");
}

function balanceText(friend) {
  if (friend.balance > 0) {
    return `You owe ${friend.name} ${formatAmount(friend.balance)}`;
  }
  if (friend.balance < 0) {
    return `${friend.name} owes you ${formatAmount(friend.balance)}`;
  }
  return `You and ${friend.name} are even`;
}

function renderFriends() {
  friendsList.innerHTML = "";

  friends.forEach((friend) => {
    const row = document.createElement("div");
    row.className = "friend";

    row.innerHTML = `
      <div class="avatar">${friend.name.charAt(0)}</div>
      <div class="friend-info">
        <div class="friend-name">${friend.name}</div>
        <div class="balance ${friend.balance > 0 ? "positive" : friend.balance < 0 ? "negative" : ""}">
          ${balanceText(friend)}
        </div>
      </div>
      <button type="button" data-friend-id="${friend.id}">Split</button>
    `;

    row.querySelector("button").addEventListener("click", () => {
      showSplitForm(friend.id);
    });

    friendsList.appendChild(row);
  });
}

function showSplitForm(friendId) {
  const friend = friends.find((item) => item.id === friendId);

  splitPanel.innerHTML = `
    <h2>Split Bill with ${friend.name}</h2>
    <form id="splitForm">
      <div class="form-row">
        <label for="totalBill">Total Bill</label>
        <input id="totalBill" type="number" min="0" step="0.01" placeholder="Enter total bill" required>
      </div>

      <div class="form-row">
        <label for="yourExpense">Your Expense</label>
        <input id="yourExpense" type="number" min="0" step="0.01" placeholder="Enter your share" required>
      </div>

      <div class="form-row">
        <label for="friendExpense">${friend.name}'s Expense</label>
        <input id="friendExpense" type="number" min="0" step="0.01" placeholder="Enter friend's share" required>
      </div>

      <div class="form-row">
        <label for="payer">Who paid the bill?</label>
        <select id="payer">
          <option value="you">You</option>
          <option value="friend">${friend.name}</option>
        </select>
      </div>

      <button class="split-button" type="submit">Split</button>
      <p id="formMessage" class="message"></p>
    </form>
  `;

  const form = document.getElementById("splitForm");
  const totalInput = document.getElementById("totalBill");
  const yourInput = document.getElementById("yourExpense");
  const friendInput = document.getElementById("friendExpense");
  const payerInput = document.getElementById("payer");
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const total = Number(totalInput.value);
    const yourShare = Number(yourInput.value);
    const friendShare = Number(friendInput.value);

    if (Math.abs(yourShare + friendShare - total) > 0.01) {
      message.textContent = "Your expense and your friend's expense must add up to the total bill.";
      return;
    }

    // Positive balance means the friend owes you; negative means you owe the friend.
    const amountToSettle = payerInput.value === "you" ? friendShare : -yourShare;
    friend.balance += amountToSettle;

    renderFriends();
    splitPanel.innerHTML = `
      <h2>Bill split successfully</h2>
      <p class="hint">The bill with ${friend.name} has been added.</p>
      <p><strong>Total bill:</strong> ${formatAmount(total)}</p>
      <p><strong>Your share:</strong> ${formatAmount(yourShare)}</p>
      <p><strong>${friend.name}'s share:</strong> ${formatAmount(friendShare)}</p>
      <button type="button" id="splitAgain">Split another bill</button>
    `;

    document.getElementById("splitAgain").addEventListener("click", () => {
      showSplitForm(friend.id);
    });
  });
}

renderFriends();
