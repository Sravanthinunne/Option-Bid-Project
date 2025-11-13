let items = [];
let itemIdCounter = 0;

function addItem() {
  const itemName = document.getElementById("item-name").value.trim();
  const itemPrice = parseInt(document.getElementById("item-price").value.trim());
  const itemList = document.getElementById("item-list");

  if (!itemName || isNaN(itemPrice) || itemPrice <= 0) {
    alert("Please enter a valid item name and starting price.");
    return;
  }

  const id = itemIdCounter++;
  const item = {
    id,
    name: itemName,
    highestBid: itemPrice,
    highestBidder: "None"
  };
  items.push(item);

  const itemDiv = document.createElement("div");
  itemDiv.className = "auction-box";
  itemDiv.innerHTML = `
    <h3>${item.name}</h3>
    <div id="bid-${id}" class="bid-info">Starting at ₹${item.highestBid}</div>
    <input type="text" id="bidder-${id}" placeholder="Your Name" />
    <input type="number" id="amount-${id}" placeholder="Bid Amount" />
    <div class="buttons">
      <button onclick="placeBid(${id})">Place Bid</button>
      <button onclick="clearInputs(${id})">Enter Another Bid</button>
    </div>
    <div id="msg-${id}" class="status-message"></div>
  `;
  itemList.appendChild(itemDiv);

  document.getElementById("item-name").value = "";
  document.getElementById("item-price").value = "";
}

function placeBid(itemId) {
  const nameInput = document.getElementById(`bidder-${itemId}`);
  const amountInput = document.getElementById(`amount-${itemId}`);
  const msgDiv = document.getElementById(`msg-${itemId}`);
  const bidDiv = document.getElementById(`bid-${itemId}`);

  const bidder = nameInput.value.trim();
  const amount = parseInt(amountInput.value.trim());
  const item = items.find(i => i.id === itemId);

  if (!bidder || isNaN(amount)) {
    msgDiv.style.color = 'red';
    msgDiv.textContent = '❌ Enter valid name and bid.';
    return;
  }

  if (amount > item.highestBid) {
    item.highestBid = amount;
    item.highestBidder = bidder;
    bidDiv.textContent = `Highest: ₹${item.highestBid} by ${item.highestBidder}`;
    msgDiv.style.color = 'green';
    msgDiv.textContent = `✅ Bid placed by ${bidder} for ₹${amount}`;
  } else {
    msgDiv.style.color = 'orange';
    msgDiv.textContent = '⚠️ Bid must be higher than current.';
  }
}

function clearInputs(itemId) {
  document.getElementById(`bidder-${itemId}`).value = '';
  document.getElementById(`amount-${itemId}`).value = '';
  document.getElementById(`msg-${itemId}`).textContent = '';
}
