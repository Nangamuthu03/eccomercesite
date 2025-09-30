 const userId = sessionStorage.getItem("userId");
    const username = sessionStorage.getItem("username");
    document.getElementById("usernameDisplay").innerText = username ? `${username}` : "";

    // Logout functionality
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.clear();
        window.location.href = "login.html";
    });

    // Load cart items
    function loadCartItems() {
        fetch(`http://localhost:8080/api/cart/${userId}`)
            .then(response => response.json())
            .then(data => {
                const tableBody = document.getElementById("cartTableBody");
                tableBody.innerHTML = "";

                if (data.length === 0) {
                    tableBody.innerHTML = `<tr><td colspan="5">Your cart is empty</td></tr>`;
                    return;
                }

				data.forEach(item => {
				    let total = (item.price * item.quantity).toFixed(2);
				    let imageTag = item.imageBase64 
				        ? `<img src="data:image/jpeg;base64,${item.imageBase64}" width="60" height="60"/>` 
				        : "No Image";

				    tableBody.innerHTML += `
				        <tr>
				            <td>${item.productName}</td>
				            <td>${imageTag}</td>
				            <td>${item.price.toFixed(2)}</td>
				            <td>${item.quantity}</td>
				            <td>${total}</td>
				            <td><button class="order-btn" onclick="placeOrder(${item.productId}, ${item.quantity})">Place Order</button></td>
				            <td><button class="remove-btn" onclick="removeFromCart(${item.cartId})">Remove</button></td>
				        </tr>
				    `;
				});

            })
            .catch(error => console.error("Error loading cart:", error));
    }

    // Place order
   function placeOrder(productId, quantity) {
    fetch("http://localhost:8080/api/orders/place", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            userId: parseInt(userId),
            productId: productId,
            quantity: quantity
        })
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        loadCartItems();
    })
    .catch(error => console.error("Error placing order:", error));
}


    loadCartItems();
    
    //remove items
    function removeFromCart(cartId) {
        if (!confirm("Are you sure you want to remove this item from cart?")) return;

        fetch(`http://localhost:8080/api/cart/remove/${cartId}`, {
            method: "DELETE"
        })
        .then(res => {
            if (res.ok) {
                alert("Item removed from cart");
                loadCartItems();
            } else {
                alert("Failed to remove item");
            }
        })
        .catch(error => console.error("Error removing cart item:", error));
    }
