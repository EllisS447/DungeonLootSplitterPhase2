const loot = [];

// Check for invalid entries.
function addLoot() {
    let name = document.getElementById("lootName").value.trim();
    let lootValue = document.getElementById("lootValue").value;
    let value = Number(lootValue);
    let quantity = Number(document.getElementById("lootQuantity").value);
    let message = document.getElementById("addMessage");

    if (name === "") {
        message.textContent = "Enter a loot name.";
        return;
    }

    if (lootValue === "" || !Number.isFinite(value)) {
        message.textContent = "Enter a valid loot value.";
        return;
    }

    if (value < 0) {
        message.textContent = "Loot value cannot be negative.";
        return;
    }

    if (document.getElementById("lootValue").validity.stepMismatch) {
        message.textContent = "Enter a value with no more than two decimal places.";
        return;
    }

    if (quantity < 1 || !Number.isInteger(quantity)) {
        message.textContent = "Enter a whole number for quantity.";
        return;
    }

    loot.push({name: name, value: value, quantity: quantity});
    message.textContent = "";

    updateUI();
}

// Remove the selected loot.
function removeLoot(index) {
    loot.splice(index, 1);
    updateUI();
}

// Update the loot list and results.
function updateUI() {
    let list = document.getElementById("lootRows");
    let partySize = Number(document.getElementById("partySize").value);
    let message = document.getElementById("splitMessage");
    let splitButton = document.getElementById("splitLootButton");
    let totalRow = document.getElementById("totalRow");
    let splitResults = document.getElementById("splitResults");
    let noLootMessage = document.getElementById("noLootMessage");
    let lootTable = document.getElementById("lootTable");
    let total = 0;

    // Calculate the total using value and quantity.
    for (let i = 0; i < loot.length; i++) {
        total += loot[i].value * loot[i].quantity;
    }

    // Clear the old list before displaying the loot.
    list.textContent = "";

    for (let i = 0; i < loot.length; i++) {
        let row = document.createElement("div");
        row.className = "loot-row";
        row.setAttribute("role", "row");

        let nameCell = document.createElement("div");
        nameCell.className = "loot-cell";
        nameCell.setAttribute("role", "cell");
        nameCell.textContent = loot[i].name;

        let valueCell = document.createElement("div");
        valueCell.className = "loot-cell";
        valueCell.setAttribute("role", "cell");
        valueCell.textContent = "$" + loot[i].value.toFixed(2);

        let quantityCell = document.createElement("div");
        quantityCell.className = "loot-cell";
        quantityCell.setAttribute("role", "cell");
        quantityCell.textContent = loot[i].quantity;

        let actionCell = document.createElement("div");
        actionCell.className = "loot-cell";
        actionCell.setAttribute("role", "cell");

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", "Remove " + loot[i].name);

        removeButton.addEventListener("click", function () {
            removeLoot(i);
        });

        actionCell.appendChild(removeButton);

        row.appendChild(nameCell);
        row.appendChild(valueCell);
        row.appendChild(quantityCell);
        row.appendChild(actionCell);

        list.appendChild(row);
    }

    // Display the same loot total in both sections.
    document.getElementById("totalLoot").textContent = total.toFixed(2);
    document.getElementById("splitTotal").textContent = total.toFixed(2);

    // Hide results when there is no loot.
    if (loot.length === 0) {
        noLootMessage.classList.remove("hidden");
        lootTable.classList.add("hidden");
        totalRow.classList.add("hidden");
        splitResults.classList.add("hidden");
        splitButton.disabled = true;
        message.textContent = "";
        return;
    }

    noLootMessage.classList.add("hidden");
    lootTable.classList.remove("hidden");
    totalRow.classList.remove("hidden");

    // Check for valid party size.
    if (partySize < 1 || !Number.isInteger(partySize)) {
        splitResults.classList.add("hidden");
        splitButton.disabled = true;
        message.textContent = "Enter a whole number of party members.";
        return;
    }

    // Split the total evenly amoung party members.
    let lootPerMember = total / partySize;

    document.getElementById("lootPerMember").textContent = "$" + lootPerMember.toFixed(2);

    splitResults.classList.remove("hidden");
    splitButton.disabled = false;
    message.textContent = "";
}

// Event listeners
document.getElementById("addLootButton").addEventListener("click", addLoot);
document.getElementById("splitLootButton").addEventListener("click", updateUI);
document.getElementById("partySize").addEventListener("input", updateUI);

// Update the page when it loads.
updateUI();

