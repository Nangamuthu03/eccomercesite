 const userId = sessionStorage.getItem("userId");

    fetch('http://localhost:8080/api/products')
    .then(response => response.json())
    .then(data => {
  let output = "";
  data.forEach(product => {
    output += `
      <div class="product-card">
        <img src="http://localhost:8080/api/products/image/${product.id}" />
             <br>
       <div class="details">
        <h3>${product.name}</h3>
        <p>Description: ${product.description}</p>
        <p>Price: ${product.price}</p>
        <p><strong>Available Quantity:</strong> ${product.quantity}</p>
        <p><input type="number" id="qty-${product.id}" placeholder="Quantity" min="1" max="${product.quantity}" value="1" /></p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
        <button onclick="placeOrderDirect(${product.id}, ${product.price})">Place Order</button></div>
      </div>`;
  });
  document.getElementById("products").innerHTML = output;
});

    function addToCart(productId) {
        const quantity = parseInt(document.getElementById(`qty-${productId}`).value);

        if (!quantity || quantity <= 0) {
            alert("Please enter a valid quantity");
            return;
        }

        const userId = sessionStorage.getItem("userId");

        fetch("http://localhost:8080/api/cart/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user: { id: parseInt(userId) },
                product: { id: productId },
                quantity: quantity
            })
        })
        .then(res => res.json())
        .then(() => {
            alert("Added to cart");
        })
        .catch(err => console.error(err));
    }
    const username = sessionStorage.getItem("username");
    document.getElementById("username").innerText = username;
    
    function placeOrderDirect(productId, price) {
    	  const quantity = parseInt(document.getElementById(`qty-${productId}`).value);

    	  if (!userId) {
    	    alert("Please log in first");
    	    return;
    	  }

    	  if (!quantity || quantity <= 0) {
    	    alert("Please enter a valid quantity");
    	    return;
    	  }

    	  fetch("http://localhost:8080/api/orders/place-direct", {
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
    	      window.location.reload(); // Refresh to update stock
    	    })
    	    .catch(err => alert("Error: " + err.message));
    	}

    let allProducts = []; // store products globally

 // Load products initially
 fetch('http://localhost:8080/api/products')
   .then(response => response.json())
   .then(data => {
     allProducts = data; // save all products
     displayProducts(allProducts);
   });

 function displayProducts(products) {
   let output = "";
   products.forEach(product => {
     output += `
       <div class="product-card">
         <img src="http://localhost:8080/api/products/image/${product.id}" />
         <h3>${product.name}</h3>
         <p>Description: ${product.description}</p>
         <p>Price: ${product.price}</p>
         <p><strong>Available Quantity:</strong> ${product.quantity}</p>
         <p><input type="number" id="qty-${product.id}" placeholder="Quantity" min="1" max="${product.quantity}" value="1" /></p>
         <button onclick="addToCart(${product.id})">Add to Cart</button>
         <button onclick="placeOrderDirect(${product.id}, ${product.price})">Place Order</button>
       </div>`;
   });
   document.getElementById("products").innerHTML = output;
 }

 // Search function
 function searchProducts() {
   const query = document.getElementById("searchInput").value.toLowerCase();
   const filtered = allProducts.filter(product => 
     product.name.toLowerCase().includes(query) || 
     product.description.toLowerCase().includes(query)
   );
   displayProducts(filtered);
 }


    function logout() {
        sessionStorage.removeItem("userId");
        sessionStorage.removeItem("username");
        window.location.href = "login.html";
    }
