const userId = sessionStorage.getItem("userId");
const username = sessionStorage.getItem("username");
document.getElementById("usernameDisplay").innerText = username ? `${username}` : "";

// Logout functionality
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "login.html";
});
  // Load user orders
  function loadOrders() {
	  fetch(`http://localhost:8080/api/orders/user/${userId}`)
      .then(res => res.json())
      .then(data => {
        const tableBody = document.getElementById("orderTableBody");
        tableBody.innerHTML = "";

        if (data.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="5">No orders found</td></tr>`;
          return;
        }

        data.forEach(order => {
          const deliveryDate = order.deliveryDate 
            ? new Date(order.deliveryDate).toLocaleDateString() 
            : "N/A";

          tableBody.innerHTML += `
            <tr>
              <td>${order.productName}</td>
              <td>${order.quantity}</td>
              <td>${order.price ? order.price.toFixed(2) : "0.00"}</td>
              <td>${order.orderDate}</td>
              <td>${deliveryDate}</td>
              <td><span class="status ${order.status}">${order.status}</span></td>
              
            </tr>
          `;
        });
      })
      .catch(err => console.error("Error loading orders:", err));
  }

  loadOrders();
