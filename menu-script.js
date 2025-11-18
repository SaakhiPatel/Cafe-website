// Wait for the DOM to be fully loaded before running script
document.addEventListener("DOMContentLoaded", function() {

    // --- Modal Logic ---
    const modal = document.getElementById("ingredient-modal");
    const modalText = document.getElementById("modal-ingredients-text");
    const closeBtn = document.querySelector(".close-btn");

    // Get all clickable menu items
    const menuItems = document.querySelectorAll(".menu-item");

    // Add click event to each menu item
    menuItems.forEach(item => {
        item.addEventListener("click", function() {
            // Get the ingredients from the 'data-ingredients' attribute
            const ingredients = this.getAttribute("data-ingredients");
            // Set the text inside the modal
            modalText.textContent = ingredients;
            // Show the modal, using 'flex' for better centering
            modal.style.display = "flex"; 
        });
    });

    // Close the modal when the 'x' is clicked
    closeBtn.addEventListener("click", function() {
        modal.style.display = "none";
    });

    // Close the modal if the user clicks anywhere on the dark overlay
    window.addEventListener("click", function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    // --- Quantity Synchronization Logic ---
    const quantityInputs = document.querySelectorAll(".item-quantity");
    const checkboxes = document.querySelectorAll(".item-select");

    // 1. Sync Checkbox to Quantity Change
    // Ensures if quantity > 0, the item is selected, and vice-versa.
    quantityInputs.forEach(input => {
        input.addEventListener("change", function() {
            // Find the sibling checkbox
            const li = this.closest('li');
            const checkbox = li.querySelector('.item-select');
            
            // If quantity is > 0, check the box. If 0, uncheck it.
            if (parseInt(this.value) > 0) {
                checkbox.checked = true;
            } else {
                this.value = 0; // Ensure quantity doesn't go negative
                checkbox.checked = false;
            }
        });
    });

    // 2. Sync Quantity to Checkbox Change (Primarily for initial load/reset)
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", function() {
            // Find the sibling quantity input
            const li = this.closest('li');
            const quantityInput = li.querySelector('.item-quantity');
            
            if (this.checked) {
                // If checked, ensure quantity is at least 1
                if (parseInt(quantityInput.value) < 1) {
                    quantityInput.value = 1;
                }
            } else {
                // If unchecked, set quantity to 0
                quantityInput.value = 0;
            }
        });
    });

    // --- Form Submission Logic (Updated for Quantity) ---
    const menuForm = document.getElementById("menu-form");

    menuForm.addEventListener("submit", function(event) {
        // Prevent the form from submitting the traditional way
        event.preventDefault();

        const selectedItems = [];
        
        // Iterate through quantity inputs to find selected items
        quantityInputs.forEach(input => {
            const quantity = parseInt(input.value);
            
            if (quantity > 0) {
                // Find the associated checkbox/value container
                const li = input.closest('li');
                const checkbox = li.querySelector('.item-select');
                
                // Extract name and price from the checkbox value (e.g., "Item Name|Price")
                const [name, priceStr] = checkbox.value.split('|');
                const price = parseFloat(priceStr);

                // Add the item, price, AND quantity to the list
                selectedItems.push({
                    name: name,
                    price: price,
                    quantity: quantity
                });
            }
        });

        // Check if any items were selected
        if (selectedItems.length > 0) {
            // Store the selected items in localStorage to pass to the next page
            localStorage.setItem("selectedOrder", JSON.stringify(selectedItems));

            // Redirect the user to the successful order summary page
            window.location.href = "order.html";

        } else {
            // If no, redirect to the 'no-order' page
            window.location.href = "no-order.html";
        }
    });
});