document.addEventListener("DOMContentLoaded", function() {
    const orderDataString = localStorage.getItem("selectedOrder");
    const itemsList = document.getElementById("selected-items-list");
    const totalAmountEl = document.getElementById("total-amount");
    
    // 1. Initialize totalPrice to 0. The original line was incorrect.
    let totalPrice = 0; 

    if (orderDataString) {
        const orderData = JSON.parse(orderDataString);

        orderData.forEach(item => {
            // Calculate the subtotal for the current item
            const itemSubtotal = item.price * item.quantity; 

            const li = document.createElement("li");
            // Display item name, quantity, and subtotal
            li.innerHTML = `
                <span style="font-weight:bold; color:#4A3B32;">${item.name} (x${item.quantity})</span>
                <span style="font-family:'Playfair Display'; color:#BFA37C;">₹${itemSubtotal.toFixed(2)}</span>
            `;
            itemsList.appendChild(li);
            
            // 2. Add the item's subtotal to the running grand total
            totalPrice += itemSubtotal; 
        });
    }

    totalAmountEl.textContent = `Total Amount: ₹${totalPrice.toFixed(2)}`;

});