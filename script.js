const itemList = document.getElementById("itemList");

function addItem() {
  const name = document.getElementById("foodName").value;
  const expiry = new Date(document.getElementById("expiryDate").value);
  const today = new Date();

  if (!name || !expiry) {
    alert("Please enter all details!");
    return;
  }

  let diffTime = expiry - today;
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  let statusClass = "fresh";

  if (diffDays < 0) statusClass = "expired";
  else if (diffDays <= 2) statusClass = "near-expiry";

  const item = document.createElement("div");
  item.className = `item ${statusClass}`;
  item.innerHTML = `
        <span>${name} (Expires in ${diffDays} days)</span>
        <button onclick="this.parentElement.remove()">✔</button>
      `;
  itemList.appendChild(item);

  document.getElementById("foodName").value = "";
  document.getElementById("expiryDate").value = "";
}
